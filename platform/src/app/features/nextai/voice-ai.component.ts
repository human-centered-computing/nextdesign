import { Component, DestroyRef, inject, signal, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NextAIService,AiProvider,AiDraft } from './nextai.service';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
@Component({selector:'app-voice-ai',standalone:true,imports:[FormsModule],template:`
<section class="ai"><h3>{{t('heading')}}</h3><p>{{t('review')}}</p><p>{{response('localHint')}}</p>
 <label>{{response('provider')}}<select [(ngModel)]="providerId" (ngModelChange)="clear()" [disabled]="loading()||pending()"><option value="">{{response('choose')}}</option>@for(p of providers();track p.id){<option [value]="p.id">{{p.name}}</option>}</select></label>
 @if(loading()){<p role="status">{{response('loading')}}</p>}
 @if(!loading()&&!providers().length){<p role="status">{{response('empty')}}</p><button type="button" (click)="load()">{{response('reload')}}</button>}
 @if(!canCreate()){<p>{{response('permission')}}</p>}
 <button type="button" (click)="generate()" [disabled]="pending()||loading()||!selectedProvider()||!canCreate()||text.trim().length<10">{{t('generate')}}</button>
 @if(pending()){<p role="status">{{response('working')}}</p>}
 @if(error()){<p role="alert">{{error()}}</p>}
 @if(suggestion()){<p class="draft" dir="auto">{{suggestion()}}</p>@if(provenance();as p){<small>{{p.model}} · {{p.connectionId}} · {{p.requestId}}</small>}<button type="button" (click)="use()" [disabled]="pending()">{{t('use')}}</button>}
</section>`,changeDetection:ChangeDetectionStrategy.Eager,
styles:[`.ai{padding:1rem;border:1px solid var(--border-color,#cbd8e6);border-radius:10px;margin-block:1rem}.draft{white-space:pre-wrap;overflow-wrap:anywhere}label{display:flex;flex-direction:column;gap:.4rem;margin-block:.7rem}select,button{font:inherit;padding:.7rem;color:inherit;background:var(--surface-color,#fff);border:1px solid #9ca3af;border-radius:6px;max-width:100%}button:disabled{opacity:.5}small{display:block;font-size:.875rem;overflow-wrap:anywhere;margin-block:.7rem}[role=alert]{color:var(--color-danger,#b91c1c)}`]})
export class VoiceAIComponent {
 private readonly api=inject(NextAIService);private readonly auth=inject(AuthService);private readonly destroyRef=inject(DestroyRef);readonly i18n=inject(I18nService);
 private inputText='';private revision=0;
 @Input() set text(value:string){if(value!==this.inputText){this.inputText=value;this.clear();}}get text(){return this.inputText;}
 @Output() draft=new EventEmitter<string>();readonly providers=signal<AiProvider[]>([]);readonly loading=signal(false);readonly pending=signal(false);readonly error=signal('');readonly suggestion=signal('');readonly provenance=signal<AiDraft|null>(null);
 providerId='';
 constructor(){this.load();}t(key:string){return this.i18n.translate('ai.'+key);}response(key:string){return this.i18n.translate('ai.response.'+key);}canCreate(){return this.auth.hasPermission('nextai.create');}
 selectedProvider(){return this.providers().find(p=>p.id===this.providerId);}
 clear(){this.revision++;this.suggestion.set('');this.provenance.set(null);if(this.providers().length)this.error.set('');}
 load(){if(this.pending()||this.loading())return;this.loading.set(true);this.error.set('');this.api.providers().pipe(takeUntilDestroyed(this.destroyRef),finalize(()=>this.loading.set(false))).subscribe({next:r=>{this.providers.set(r.filter(p=>p.enabled&&p.local));if(!this.selectedProvider()){this.providerId='';this.clear();}},error:()=>this.error.set(this.response('loadError'))});}
 generate(){if(this.pending()||this.loading()||!this.canCreate()||!this.selectedProvider()||this.text.trim().length<10)return;
  if(JSON.stringify(this.text).length>11000){this.error.set(this.response('limit'));return;}
  this.pending.set(true);this.error.set('');const revision=this.revision;this.suggestion.set('');this.provenance.set(null);
  this.api.suggest(this.text,this.i18n.language(),this.providerId).pipe(takeUntilDestroyed(this.destroyRef),finalize(()=>this.pending.set(false))).subscribe({next:r=>{
   if(this.revision!==revision)return;
   if(typeof r.draft==='string'&&r.draft.trim()&&r.requiresHumanReview===true&&r.verified===false&&Array.isArray(r.executedActions)&&r.executedActions.length===0){this.suggestion.set(r.draft);this.provenance.set(r);}else this.error.set(this.t('error'));
  },error:()=>{if(this.revision===revision)this.error.set(this.t('error'));}});
 }
 use(){if(this.suggestion()&&!this.pending()&&this.canCreate())this.draft.emit(this.suggestion());}
}
