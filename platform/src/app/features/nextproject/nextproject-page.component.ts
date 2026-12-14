import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/auth/auth.service';
import { ProjectDevelopmentDraftComponent } from './project-development-draft.component';
import { I18nService } from '../../core/i18n/i18n.service';
import { AnalysisSource,NextProjectService,Project } from './nextproject.service';
@Component({selector:'app-nextproject',standalone:true,imports:[FormsModule,RouterLink,ProjectDevelopmentDraftComponent],template:`<section class="nd-application page"><h1>NextProject</h1><p>{{t('help')}}</p>@if(auth.hasPermission('nextproject.create')){<app-project-development-draft (created)="afterCreate($event)"/>}<label>{{t('search')}}<input [(ngModel)]="query" maxlength="100"></label><button (click)="load()">{{t('search')}}</button>@if(error()){<p role="alert">{{t('error')}}</p>}<div class="grid"><ul>@for(project of projects();track project.id){<li><button (click)="select(project.id)">{{project.title}} · {{t('draft')}}</button></li>}</ul>@if(selected();as project){<article><h2>{{project.title}}</h2><p>{{project.problem}}</p><h3>{{t('baseline')}}</h3><p>{{project.baseline}}</p><h3>{{t('benefit')}}</h3><p>{{project.expected_benefit}}</p><p>{{t('draftHelp')}}</p>@if(project.development;as method){<p><strong>NextDeveloper</strong> · <code>{{method.moduleName}}</code></p>}@if(project.feedbackLinks?.length){<section aria-labelledby="analysis-sources-heading"><h3 id="analysis-sources-heading">{{t('sources')}}</h3>@for(link of project.feedbackLinks;track link.feedback_id;let i=$index){<div><button type="button" (click)="checkSource(project.id,link.feedback_id)">{{t('verifySource')}} {{i+1}}</button>@if(activeSource()===link.feedback_id){<div aria-live="polite">@if(sourceCard();as card){<p>{{t('source.'+card.state)}}</p>@if(card.feedbackId){<p>{{t('linkedVersion')}}: {{card.linkedVersion}} · {{t('currentVersion')}}: {{card.currentVersion}}</p><p>{{card.reason}}</p><a [routerLink]="['/nextvoicecenter']" [queryParams]="{feedback:card.feedbackId}">{{t('openSource')}}</a>}}@else{<p>{{t('sourceLoading')}}</p>}</div>}</div>}</section>}<a [routerLink]="['/module-contributions','nextproject']" [queryParams]="{project: project.id}">{{ contributionLabel() }}</a></article>}</div><button (click)="load(page-1)" [disabled]="page===0">{{t('previous')}}</button><button (click)="load(page+1)" [disabled]="projects().length<50">{{t('next')}}</button></section>`,changeDetection: ChangeDetectionStrategy.Eager,
styles:[`.page{padding:1.5rem}.grid{display:grid;grid-template-columns:1fr 1.4fr;gap:1rem}button,input{padding:.65rem;margin:.3rem;border:1px solid #ccd7e4;border-radius:6px}article p{white-space:pre-wrap}@media(max-width:800px){.grid{grid-template-columns:1fr}}`]})
export class NextProjectPageComponent {
 private readonly api=inject(NextProjectService);readonly auth=inject(AuthService);readonly i18n=inject(I18nService);readonly projects=signal<Project[]>([]);readonly selected=signal<Project|null>(null);readonly error=signal(false);query='';page=0;private sequence=0;private sourceSequence=0;
 readonly activeSource=signal<string|null>(null);readonly sourceCard=signal<AnalysisSource|null>(null);
 checkSource(project:string,source:string){
  if(this.selected()?.id!==project)return;
  const seq=++this.sourceSequence;
  this.activeSource.set(source);this.sourceCard.set(null);
  this.api.analysisSource(project,source).subscribe({
   next:card=>{
    if(seq!==this.sourceSequence)return;
    if(card?.state==='RESTRICTED'||card?.state==='UNAVAILABLE'){this.sourceCard.set({state:card.state});return;}
    if((card?.state==='VERIFIED'||card?.state==='CHANGED')&&card.feedbackId===source&&
       Number.isSafeInteger(card.linkedVersion)&&Number.isSafeInteger(card.currentVersion)&&
       typeof card.reason==='string'){this.sourceCard.set(card);return;}
    this.sourceCard.set({state:'UNAVAILABLE'});
   },
   error:()=>{if(seq===this.sourceSequence)this.sourceCard.set({state:'UNAVAILABLE'});}
  });
 }
 contributionLabel(){const language=this.i18n.legacyLanguage();return {en:'Project contributions',tr:'Proje katkıları',de:'Projektbeiträge',ar:'مساهمات المشروع'}[language] ?? 'Project contributions';}
 constructor(){this.load();}t(key:string){return this.i18n.translate('project.'+key);}
 load(page=0){if(page<0)return;this.page=page;this.error.set(false);this.api.list(this.query.trim(),page).subscribe({next:r=>this.projects.set(r),error:()=>{this.projects.set([]);this.error.set(true);}});}
 afterCreate(id:string){this.query='';this.load();this.select(id);}
 select(id:string){const seq=++this.sequence;++this.sourceSequence;this.activeSource.set(null);this.sourceCard.set(null);this.selected.set(null);this.api.detail(id).subscribe({next:r=>{if(seq===this.sequence)this.selected.set(r);},error:()=>this.error.set(true)});}
}

