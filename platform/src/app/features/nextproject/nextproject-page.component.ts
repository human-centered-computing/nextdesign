import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextProjectService,Project,QrProjectFeedback } from './nextproject.service';
@Component({
 selector:'app-nextproject',standalone:true,imports:[FormsModule,RouterLink],
 templateUrl:'./nextproject-page.component.html',styleUrl:'./nextproject-page.component.css',
 changeDetection:ChangeDetectionStrategy.Eager,
})
export class NextProjectPageComponent {
 private readonly api=inject(NextProjectService);readonly i18n=inject(I18nService);readonly projects=signal<Project[]>([]);readonly selected=signal<Project|null>(null);readonly error=signal(false);query='';page=0;private sequence=0;
 readonly qrLinks=signal<QrProjectFeedback[]>([]);readonly qrState=signal<'closed'|'loading'|'ready'|'error'>('closed');readonly qrPage=signal(0);private qrSequence=0;
 qrText(tr:string,en:string){return this.i18n.language()==='tr'?tr:en;}
 loadQrLinks(page=0){
  const project=this.selected();if(!project||page<0||this.qrState()==='loading')return;
  const sequence=++this.qrSequence;this.qrState.set('loading');this.qrLinks.set([]);
  this.api.qrFeedback(project.id,page).subscribe({
   next:r=>{if(sequence===this.qrSequence){this.qrLinks.set(r);this.qrPage.set(page);this.qrState.set('ready');}},
   error:()=>{if(sequence===this.qrSequence)this.qrState.set('error');}
  });
 }
 contributionLabel(){const language=this.i18n.legacyLanguage();return {en:'Project contributions',tr:'Proje katkıları',de:'Projektbeiträge',ar:'مساهمات المشروع'}[language] ?? 'Project contributions';}
 constructor(){this.load();}t(key:string){return this.i18n.translate('project.'+key);}
 load(page=0){if(page<0)return;this.page=page;this.error.set(false);this.api.list(this.query.trim(),page).subscribe({next:r=>this.projects.set(r),error:()=>{this.projects.set([]);this.error.set(true);}});}
 evidenceLabel(){return this.i18n.language()==='tr'?'NextVoice kanıt referansları':'NextVoice evidence references';}
 evidenceRevision(){return this.i18n.language()==='tr'?'Kaynak sürümü':'Source revision';}
 select(id:string){const seq=++this.sequence;++this.qrSequence;this.qrState.set('closed');this.qrLinks.set([]);this.selected.set(null);this.api.detail(id).subscribe({next:r=>{if(seq===this.sequence)this.selected.set(r);},error:()=>this.error.set(true)});}
}

