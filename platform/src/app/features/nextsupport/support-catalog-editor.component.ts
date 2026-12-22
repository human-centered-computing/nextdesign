import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';
import { ClipboardActionsComponent } from '../../shared/ui/clipboard-actions.component';

interface CatalogOption { id: string; name: string }
interface CatalogEntry { text: string; revision: number; updatedAt: string | null }

@Component({
  selector:'nl-support-catalog-editor', standalone:true,
  imports:[FormsModule,ClipboardActionsComponent],
  template:`
    <section aria-labelledby="support-catalog-heading" class="catalog-editor">
      <h2 id="support-catalog-heading">Destek kataloğu</h2>
      @if (!canEdit()) {
        <p role="status">Destek kataloğunu düzenlemek için NextSupport düzenleme yetkisi gerekir.</p>
      } @else {
        <p>Modülü seçin, teknik destek bilgisini yapıştırın ve kaydedin. Yalnız yetkili kullanıcıların görebileceği destek bilgisini yazın; parola, anahtar veya kişisel veri eklemeyin.</p>
        <label for="catalog-module">Modül</label>
        <select id="catalog-module" name="catalogModule" [ngModel]="module()" (ngModelChange)="select($event)" [disabled]="busy() || (loaded() && draft !== saved())">
          <option value="">Modül seçin</option>
          @for (entry of modules();track entry.id) { <option [value]="entry.id">{{entry.name}}</option> }
        </select>
        @if (module()) {
          <form (ngSubmit)="save()">
            <label for="catalog-text">Katalog metni</label>
            <div class="nd-clipboard-field">
              <textarea #catalogText id="catalog-text" name="catalogText" class="nd-clipboard-field__input" rows="9"
                        maxlength="3600" [(ngModel)]="draft" [disabled]="busy()" aria-describedby="catalog-hint"></textarea>
              <div class="nd-clipboard-field__actions">
                <nd-clipboard-actions [field]="catalogText" [(value)]="draft" [locked]="busy()" />
              </div>
            </div>
            <p id="catalog-hint">İpucu: Kesin bir soru-cevap için ayrı satırlara “Soru: …” ve “Yanıt: …” yazın. Boş metin kaydedilirse hazır kaynaklara dönülür.</p>
            <p>{{draft.length}} / 3600 · {{revision() ? 'Sürüm ' + revision() : 'Henüz ek katalog yok'}}</p>
            <button class="nd-btn nd-btn--primary" type="submit" [disabled]="busy() || !loaded() || draft === saved()">Kataloğu kaydet</button>
            @if(loaded() && draft !== saved()){
              <button class="nd-btn nd-btn--soft" type="button" (click)="discard()" [disabled]="busy()">Taslak değişikliğini geri al</button>
            }
          </form>
        }
        @if (status()) { <p role="status">{{status()}}</p> }
      }
    </section>`,
  styles:[`
    :host{display:block}.catalog-editor{max-width:48rem;margin:1rem auto;padding:1.25rem;border:1px solid var(--nd-border,#d5dde5);border-radius:1rem;background:var(--nd-surface,Canvas);display:grid;gap:.45rem}.catalog-editor h2{margin:0}.catalog-editor select{padding:.55rem}.catalog-editor form{display:grid;gap:.5rem}.catalog-editor button{justify-self:start}.catalog-editor p{margin:.15rem 0}
  `]
})
export class SupportCatalogEditorComponent {
  private readonly api=inject(ApiClient);
  private readonly auth=inject(AuthService);
  private readonly destroyRef=inject(DestroyRef);
  readonly initialModule=input('');
  readonly modules=signal<CatalogOption[]>([]);
  readonly module=signal('');
  readonly revision=signal(0);
  readonly saved=signal('');
  readonly busy=signal(false);
  readonly loaded=signal(false);
  readonly status=signal('');
  draft='';
  canEdit(){
    const roles=this.auth.user()?.realmRoles ?? [];
    return roles.includes('nextsupport.view') && roles.includes('nextsupport.update');
  }
  ngOnInit():void{
    if(!this.canEdit())return;
    this.busy.set(true);
    this.api.get<CatalogOption[]>('nextsupport/online/modules').pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next:items=>{this.modules.set(items);this.busy.set(false);if(items.some(x=>x.id===this.initialModule()))this.select(this.initialModule());},
      error:()=>{this.busy.set(false);this.status.set('Modüller yüklenemedi.');},
    });
  }
  select(id:string):void{
    if(this.busy() || (id && !this.modules().some(x=>x.id===id)))return;
    if(this.loaded() && this.draft!==this.saved()){
      this.status.set('Önce bu modüldeki değişikliğinizi kaydedin.');
      return;
    }
    this.module.set(id);this.draft='';this.saved.set('');this.loaded.set(false);this.revision.set(0);this.status.set('');
    if(!id)return;
    this.busy.set(true);
    this.api.get<CatalogEntry>(this.path(id)).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next:entry=>{this.apply(entry);this.busy.set(false);},
      error:()=>{this.busy.set(false);this.status.set('Katalog yüklenemedi veya düzenleme yetkisi yok.');},
    });
  }
  save():void{
    const id=this.module();
    if(!id||this.busy()||!this.loaded()||!this.canEdit()||this.draft===this.saved()||this.draft.length>3600)return;
    this.busy.set(true);this.status.set('');
    this.api.put<CatalogEntry>(this.path(id),{text:this.draft,revision:this.revision()}).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next:entry=>{this.apply(entry);this.busy.set(false);this.status.set('Kaydedildi. Sonraki destek sorusu güncel kataloğu kullanacak.');},
      error:err=>{this.busy.set(false);this.status.set(err.status===409?'Bu katalog başka bir oturumda değişti. Taslağı kopyalayıp sayfayı yenileyin.':'Katalog kaydedilemedi. Yazdığınız metin korunuyor.');},
    });
  }
  discard():void{if(!this.busy()){this.draft=this.saved();this.status.set('Kaydedilmemiş değişiklikler geri alındı.');}}
  private apply(entry:CatalogEntry):void{this.draft=entry.text;this.saved.set(entry.text);this.revision.set(entry.revision);this.loaded.set(true);}
  private path(id:string):string{return 'nextsupport/online/'+encodeURIComponent(id)+'/catalog';}
}
