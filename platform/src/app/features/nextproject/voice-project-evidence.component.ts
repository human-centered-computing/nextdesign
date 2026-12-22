import { ChangeDetectionStrategy, Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextProjectService, Project, ProjectEvidence } from './nextproject.service';

@Component({selector:'app-voice-project-evidence',standalone:true,imports:[FormsModule],changeDetection:ChangeDetectionStrategy.OnPush,
 styles:[`:host{display:block}.evidence{border:1px solid var(--nd-border,#c5cfcb);padding:1rem;border-radius:.7rem;margin-block:1rem}.actions{display:flex;gap:.65rem;align-items:end;flex-wrap:wrap}label{display:grid;gap:.3rem}p{margin-block:.5rem}`],
 template:`<section class="evidence">
 <h3>{{t('Projeye NextVoice kanıtı bağla','Link NextVoice evidence to project')}}</h3>
 <p>{{t('Yalnız bu kayda zaten bağlı projeler seçilebilir. Başvurunun metni kopyalanmaz; NextVoice kaydının doğrulanan sürümü referans olarak saklanır.','Only projects already linked to this case can be selected. The report text stays in NextVoice; a verified source revision is recorded as a reference.')}}</p>
 @if(projects().length){<div class="actions">
  <label>{{t('Bağlı proje','Linked project')}}<select [(ngModel)]="selected" (ngModelChange)="saved.set(null)" [disabled]="busy()"><option value="">{{t('Proje seçin','Select project')}}</option>
  @for(project of projects();track project.id){<option [value]="project.id">{{project.title}}</option>}</select></label>
  <button type="button" class="nd-btn nd-btn--primary" (click)="save()" [disabled]="!selected||busy()">{{t('Kanıt referansını kaydet','Save evidence reference')}}</button>
 </div>}@else if(!busy()&&!error()){<p>{{t('Önce kaydı NextVoiceCenter’da bir projeye bağlayın.','Link the case to a project in NextVoiceCenter first.')}}</p>}
 @if(error()){<p role="alert">{{t('Bağlantı tamamlanamadı. Proje ve kayıt erişimini kontrol edin.','Could not complete the link. Check access to the project and case.')}}</p>}
 @if(saved();as item){<p role="status">{{t('Projeye kanıt referansı kaydedildi. Kaynak sürümü:','Evidence reference saved to the project. Source revision:')}} {{item.sourceVersion}}</p>}
 </section>`})
export class VoiceProjectEvidenceComponent {
 private readonly api=inject(NextProjectService);
 private readonly destroy=inject(DestroyRef);
 private readonly i18n=inject(I18nService);
 private feedback='';private sequence=0;selected='';
 readonly projects=signal<Project[]>([]);readonly busy=signal(false);readonly error=signal(false);readonly saved=signal<ProjectEvidence|null>(null);
 @Input({required:true}) set feedbackId(value:string){
  if(value===this.feedback)return;const current=++this.sequence;
  this.feedback=value;this.selected='';this.projects.set([]);this.error.set(false);this.saved.set(null);this.busy.set(true);
  this.api.linked(value).pipe(takeUntilDestroyed(this.destroy),finalize(()=>{if(current===this.sequence)this.busy.set(false);})).subscribe({
   next:projects=>{if(current===this.sequence)this.projects.set(projects);},error:()=>{if(current===this.sequence)this.error.set(true);}
  });
 }
 t(tr:string,en:string){return this.i18n.language()==='tr'?tr:en;}
 save(){
  if(this.busy()||!this.projects().some(p=>p.id===this.selected))return;
  const current=this.sequence;this.error.set(false);this.saved.set(null);this.busy.set(true);
  this.api.linkEvidence(this.selected,this.feedback).pipe(takeUntilDestroyed(this.destroy),
    finalize(()=>{if(current===this.sequence)this.busy.set(false);})).subscribe({
      next:r=>{if(current===this.sequence)this.saved.set(r);},error:()=>{if(current===this.sequence)this.error.set(true);}
    });
 }
}
