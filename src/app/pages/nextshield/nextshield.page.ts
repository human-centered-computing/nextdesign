import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';

type Entry = {token:string;value:string;kind:string};
type Session = { masked_text: string; session_id: string; restore_key: string; counts: Record<string,number> };
@Component({standalone:true, imports:[FormsModule,TranslatePipe], changeDetection:ChangeDetectionStrategy.Eager,
 styles:[`:host{display:block} .columns{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));gap:1rem} textarea{display:block;box-sizing:border-box;width:100%;min-height:12rem;margin:.5rem 0 1rem;padding:1rem;border:1px solid var(--nd-border,#ccd);border-radius:.5rem;background:var(--nd-surface,#fff);color:inherit;font:inherit} .terms{min-height:5rem} button{margin:.5rem .5rem .5rem 0} label{display:block} .notice{border-inline-start:4px solid #b7791f;padding:1rem} .actions{display:flex;align-items:center;flex-wrap:wrap;gap:1rem}`],
 template:`
 <section class="nd-card"><h1>NextShield</h1><p>{{ 'shield.intro' | t }}</p><p class="notice">{{ 'shield.caution' | t }}</p></section>
 <nav class="nd-card actions" [attr.aria-label]="'shield.workflow' | t"><span>01 · {{ 'shield.original' | t }}</span><span>→</span><span>02 · {{ 'shield.masked' | t }}</span><span>→</span><span>03 · {{ 'shield.restored' | t }}</span></nav>
 <fieldset [disabled]="busy()" style="border:0;padding:0;margin:0">
 <div class="columns">
 <section class="nd-card"><h2>{{ 'shield.encode' | t }}</h2>
 <label for="shield-file">{{ 'shield.import' | t }}</label><input id="shield-file" type="file" accept=".txt,.csv,.tsv,.md" (change)="importText($event)"><p>{{ 'shield.importHint' | t }}</p>
 <label for="shield-raw">{{ 'shield.original' | t }}</label><textarea id="shield-raw" [(ngModel)]="raw" (ngModelChange)="invalidate()" #source maxlength="16000" spellcheck="false" autocomplete="off"></textarea>
 <p>{{ raw.length }} / 16000 · {{ 'shield.characters' | t }}</p><button class="nd-btn nd-btn--soft" (click)="addSelection(source)">{{ 'shield.addSelection' | t }}</button>
 <label for="shield-terms">{{ 'shield.terms' | t }}</label><textarea id="shield-terms" class="terms" [(ngModel)]="terms" (ngModelChange)="invalidate()" spellcheck="false" autocomplete="off"></textarea>
 <button class="nd-btn nd-btn--primary" (click)="encode()" [disabled]="!raw.trim()">{{ 'shield.encode' | t }}</button>
 <button class="nd-btn nd-btn--soft" (click)="sample()">{{ 'shield.sample' | t }}</button></section>
 <section class="nd-card"><h2>{{ 'shield.masked' | t }}</h2><textarea [value]="masked()" readonly [attr.aria-label]="'shield.masked' | t" spellcheck="false"></textarea>
 <p>{{ counts() }}</p>
 @if(entries().length){<details><summary>{{ 'shield.dictionary' | t }} · {{ entries().length }}</summary><p>{{ 'shield.dictionaryHint' | t }}</p><div style="overflow:auto"><table><thead><tr><th>{{ 'shield.original' | t }}</th><th>{{ 'shield.token' | t }}</th><th>{{ 'shield.category' | t }}</th></tr></thead><tbody>@for(entry of entries();track entry.token){<tr><td><bdi>{{ entry.value }}</bdi></td><td><code>{{ entry.token }}</code></td><td>{{ entry.kind }}</td></tr>}</tbody></table></div></details>}
 <label><input type="checkbox" [(ngModel)]="reviewed" [disabled]="!masked()"> {{ 'shield.review' | t }}</label>
 <button class="nd-btn nd-btn--primary" [disabled]="!masked() || !reviewed" (click)="copy(masked())">{{ 'shield.copy' | t }}</button>
 <button class="nd-btn nd-btn--soft" [disabled]="!masked()" (click)="response=masked(); restored.set('')">{{ 'shield.roundtrip' | t }}</button></section></div>
 <div class="columns"><section class="nd-card"><h2>{{ 'shield.decode' | t }}</h2><label for="shield-response">{{ 'shield.response' | t }}</label>
 <textarea id="shield-response" [(ngModel)]="response" (ngModelChange)="restored.set('')" maxlength="48000" spellcheck="false" autocomplete="off"></textarea>
 <button class="nd-btn nd-btn--primary" [disabled]="!session || !response.trim()" (click)="decode()">{{ 'shield.decode' | t }}</button></section>
 <section class="nd-card"><h2>{{ 'shield.restored' | t }}</h2><textarea [value]="restored()" readonly [attr.aria-label]="'shield.restored' | t" spellcheck="false"></textarea>
 <button class="nd-btn nd-btn--soft" [disabled]="!restored()" (click)="copy(restored())">{{ 'shield.copy' | t }}</button></section></div>
 <div class="nd-card actions"><p role="status" aria-live="polite">{{ status() | t }}</p><button class="nd-btn nd-btn--soft" (click)="clear()">{{ 'shield.clear' | t }}</button></div>
 </fieldset>`})
export class NextShieldPage implements OnDestroy {
 private readonly http=inject(HttpClient);
 raw='';terms='';response='';reviewed=false;
 session:Session|null=null;readonly masked=signal('');readonly restored=signal('');readonly counts=signal('');readonly busy=signal(false);readonly status=signal('shield.ready');
 readonly entries=signal<Entry[]>([]);
 private expiry:ReturnType<typeof setTimeout>|undefined;
 invalidate(){this.entries.set([]);this.masked.set('');this.counts.set('');this.reviewed=false;this.restored.set('');}
 sample(){this.raw='Contact Ayşe Örnek: ayse@example.invalid';this.terms='Ayşe Örnek';this.invalidate();}
 addSelection(source:HTMLTextAreaElement){const selected=this.raw.slice(source.selectionStart,source.selectionEnd).trim();if(selected.length<2||selected.length>250){this.status.set('shield.selectionHint');return;}const list=this.terms.split('\n').map(s=>s.trim()).filter(Boolean);if(!list.includes(selected))list.push(selected);this.terms=list.join('\n');this.invalidate();}
 async importText(event:Event){const input=event.target as HTMLInputElement;const file=input.files?.[0];input.value='';if(!file)return;if(!/\.(txt|csv|tsv|md)$/i.test(file.name)||file.size>64000){this.status.set('shield.importError');return;}await this.run(async()=>{const text=await file.text();if(text.length>16000){this.status.set('shield.importError');return;}this.raw=text;this.invalidate();this.status.set('shield.imported');});}
 private async run(task:()=>Promise<void>){if(this.busy())return;this.busy.set(true);try{await task();}catch{this.status.set('shield.error');}finally{this.busy.set(false);}}
 encode(){void this.run(async()=>{this.invalidate();const credentials=this.session?{session_id:this.session.session_id,restore_key:this.session.restore_key}:{};
 const s=await firstValueFrom(this.http.post<Session>('/api/nextshield/encode',{text:this.raw,manual_terms:this.terms.split('\n').map(s=>s.trim()).filter(Boolean),...credentials}));
 this.session=s;this.masked.set(s.masked_text);this.counts.set(Object.entries(s.counts).map(([k,n])=>k+': '+n).join(' · '));this.status.set('shield.encoded');this.scheduleExpiry();
 const dictionary=await firstValueFrom(this.http.get<{entries:Entry[]}>('/api/nextshield/sessions/'+encodeURIComponent(s.session_id)+'/dictionary',{headers:{'X-NextShield-Session-Key':s.restore_key}}));this.entries.set(dictionary.entries);});}
 decode(){void this.run(async()=>{this.restored.set('');if(!this.session)return;
 const d=await firstValueFrom(this.http.post<{text:string;unresolved_tokens:string[]}>('/api/nextshield/decode',{text:this.response,session_id:this.session.session_id,restore_key:this.session.restore_key}));
 this.restored.set(d.text);this.status.set(d.unresolved_tokens.length?'shield.unresolved':'shield.decoded');this.scheduleExpiry();});}
 copy(text:string){void this.run(async()=>{await navigator.clipboard.writeText(text);this.status.set('shield.copied');});}
 private scheduleExpiry(){clearTimeout(this.expiry);this.expiry=setTimeout(()=>{this.wipe();this.status.set('shield.expired');},900000);}
 private wipe(){clearTimeout(this.expiry);this.session=null;this.raw='';this.terms='';this.response='';this.invalidate();}
 private remove(s:Session){return firstValueFrom(this.http.delete('/api/nextshield/sessions/'+encodeURIComponent(s.session_id),{headers:{'X-NextShield-Session-Key':s.restore_key}}));}
 clear(){void this.run(async()=>{const s=this.session;this.wipe();if(s){try{await this.remove(s);}catch{this.status.set('shield.deleteFailed');return;}}this.status.set('shield.cleared');});}
 ngOnDestroy(){const s=this.session;this.wipe();if(s)void this.remove(s).catch(()=>{});}
}
