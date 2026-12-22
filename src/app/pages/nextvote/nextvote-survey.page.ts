import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService } from '@platform/core/i18n/i18n.service';
import { ApprovalDraftService } from '../nextapproval/approval-draft.service';
import { NextVoteSurveyService, PollAudience, Survey, SurveyDraft, SurveyHandoff } from './nextvote-survey.service';
import { NEXTVOTE_REPORT } from './nextvote-report';

type Load='idle'|'loading'|'ready'|'error';

@Component({
 selector:'nl-nextvote-survey',standalone:true,imports:[FormsModule,RouterLink],
 templateUrl:'./nextvote-survey.page.html',styleUrl:'./nextvote-survey.page.css',
 changeDetection:ChangeDetectionStrategy.Default,
})
export class NextVoteSurveyPage {
 readonly i18n=inject(I18nService);
 private readonly auth=inject(AuthService);
 private readonly api=inject(NextVoteSurveyService);
 private readonly doc=inject(DOCUMENT);
 private readonly route=inject(ActivatedRoute);
 private readonly approval=inject(ApprovalDraftService);
 private readonly renderReport=inject(NEXTVOTE_REPORT);
 private readonly destroy=inject(DestroyRef);
 readonly resultsMode=this.route.snapshot.data['surveyResults']===true;
 readonly surveys=signal<Survey[]>([]);
 readonly selected=signal<Survey|null>(null);
 readonly candidates=signal<PollAudience[]>([]);
 readonly audience=signal<PollAudience[]>([]);
 readonly handoff=signal<SurveyHandoff|null>(null);
 readonly listState=signal<Load>('idle');
 readonly detailState=signal<Load>('idle');
 readonly searchState=signal<Load>('idle');
 readonly handoffState=signal<Load>('idle');
 readonly busy=signal(false);
 readonly creating=signal(false);
 readonly closeConfirm=signal(false);
 readonly feedback=signal<'created'|'voted'|'closed'|'approval'|'planned'|'error'|null>(null);
 private alive=true;
 private listSeq=0;private detailSeq=0;private searchSeq=0;
 private fingerprint='';private requestKey='';
 title='';question='';searchTerm='';optionId='';publishDate='';
 readonly timeZone=Intl.DateTimeFormat().resolvedOptions().timeZone;
 options:{id:number;label:string}[]=[];private optionSeq=0;
 constructor(){
  this.defaultOptions();
  if(!this.resultsMode)this.load();
  this.destroy.onDestroy(()=>this.alive=false);
 }
 text(tr:string,en:string){return this.i18n.language()==='tr'?tr:en;}
 can(permission:string){return this.auth.hasPermission(permission);}
 canApprove(){return this.can('nextapproval.view')&&this.can('nextapproval.create');}
 start(){if(this.busy()||!this.can('nextvote.create'))return;this.feedback.set(null);this.creating.set(true);}
 cancel(){if(!this.busy())this.creating.set(false);}
 defaultOptions(){this.options=[this.newOption(this.text('Katılıyorum','I agree')),this.newOption(this.text('Katılmıyorum','I disagree'))];}
 private newOption(label=''){return {id:++this.optionSeq,label};}
 add(){if(this.options.length<10&&!this.busy())this.options.push(this.newOption());}
 remove(id:number){if(this.options.length>2&&!this.busy())this.options=this.options.filter(row=>row.id!==id);}
 search(){
  const q=this.searchTerm.trim();if(q.length<2||this.busy()||!this.can('nextvote.create'))return;
  const seq=++this.searchSeq;this.searchState.set('loading');this.candidates.set([]);
  this.api.search(q).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{if(seq===this.searchSeq){this.candidates.set(r.items);this.searchState.set('ready');}},
   error:()=>{if(seq===this.searchSeq)this.searchState.set('error');},
  });
 }
 includes(row:PollAudience){return this.audience().some(a=>a.kind===row.kind&&a.id===row.id);}
 addAudience(row:PollAudience){if(!this.busy()&&!this.includes(row)&&this.audience().length<100)this.audience.update(a=>[...a,row]);}
 removeAudience(row:PollAudience){if(!this.busy())this.audience.update(a=>a.filter(x=>x.kind!==row.kind||x.id!==row.id));}
 canCreate(){
   const opts=this.options.map(x=>x.label.trim());
   return this.title.trim().length>0&&this.question.trim().length>0&&this.audience().length>0&&
    opts.length>=2&&opts.every(x=>!!x)&&new Set(opts.map(x=>x.normalize('NFC').toLocaleLowerCase())).size===opts.length;
 }
 create(){
  if(!this.can('nextvote.create')||!this.canCreate()||this.busy())return;
  const input:SurveyDraft={title:this.title.trim(),question:this.question.trim(),
   options:this.options.map(x=>x.label.trim()),audience:this.audience().map(({kind,id})=>({kind,id}))};
  const fp=JSON.stringify(input);if(fp!==this.fingerprint){this.fingerprint=fp;this.requestKey=crypto.randomUUID();}
  this.feedback.set(null);this.busy.set(true);
  this.api.create(input,this.requestKey).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.busy.set(false))).subscribe({
   next:r=>{this.selected.set(r);this.detailState.set('ready');this.handoff.set(null);this.handoffState.set('idle');this.optionId='';this.publishDate='';
    this.creating.set(false);this.title='';this.question='';this.audience.set([]);this.candidates.set([]);this.searchState.set('idle');this.searchTerm='';++this.searchSeq;
    this.fingerprint='';this.defaultOptions();this.feedback.set('created');this.load();},
   error:()=>this.feedback.set('error'),
  });
 }
 load(){
  const seq=++this.listSeq;this.listState.set('loading');
  this.api.list().pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{if(seq===this.listSeq){this.surveys.set(r.items);this.listState.set('ready');}},
   error:()=>{if(seq===this.listSeq){this.surveys.set([]);this.listState.set('error');}},
  });
 }
 select(id:string){
  if(this.busy())return;
  const seq=++this.detailSeq;
  this.feedback.set(null);this.selected.set(null);this.detailState.set('loading');this.closeConfirm.set(false);
  this.optionId='';this.publishDate='';this.handoff.set(null);this.handoffState.set('idle');
  this.api.get(id).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{if(seq===this.detailSeq){this.selected.set(r);this.publishDate=this.localDate(r.publicationAt);this.detailState.set('ready');}},
   error:()=>{if(seq===this.detailSeq)this.detailState.set('error');},
  });
 }
 vote(){
  const poll=this.selected();if(this.busy()||!poll||poll.status!=='OPEN'||!poll.canVote||poll.myOptionId||
    !poll.options.some(x=>x.id===this.optionId))return;
  this.feedback.set(null);this.busy.set(true);
  this.api.vote(poll.id,this.optionId).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.busy.set(false))).subscribe({
   next:r=>{this.selected.set(r);this.feedback.set('voted');this.load();},
   error:()=>this.feedback.set('error'),
  });
 }
 close(){
  const poll=this.selected();if(this.busy()||!this.closeConfirm()||!poll?.canClose||poll.status!=='OPEN')return;
  this.feedback.set(null);this.busy.set(true);
  this.api.close(poll.id).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.busy.set(false))).subscribe({
   next:r=>{this.selected.set(r);this.closeConfirm.set(false);this.feedback.set('closed');this.load();},
   error:()=>this.feedback.set('error'),
  });
 }
 showHandoff(){
  const p=this.selected();if(!p||p.status!=='CLOSED'||!p.canHandoff||this.busy())return;
  const seq=this.detailSeq;this.handoffState.set('loading');
  this.api.handoff(p.id).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:s=>{if(seq===this.detailSeq){if(s.id!==p.id){this.handoffState.set('error');return;}this.handoff.set(s);this.handoffState.set('ready');}},
   error:()=>{if(seq===this.detailSeq)this.handoffState.set('error');},
  });
 }
 private localDate(value:string|null|undefined):string{
  if(!value)return '';
  const date=new Date(value);if(!Number.isFinite(date.getTime()))return '';
  const shifted=new Date(date.getTime()-date.getTimezoneOffset()*60000);
  return shifted.toISOString().slice(0,16);
 }
 savePublication(){
  const poll=this.selected();
  if(this.busy()||!poll?.canPlanPublication||poll.status!=='CLOSED')return;
  const instant=this.publishDate?new Date(this.publishDate):null;
  if(instant&&(!Number.isFinite(instant.getTime())||instant.getTime()<=Date.now())){this.feedback.set('error');return;}
  this.feedback.set(null);this.busy.set(true);
  this.api.publication(poll.id,instant?.toISOString()??null).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.busy.set(false))).subscribe({
   next:r=>{this.selected.set(r);this.publishDate=this.localDate(r.publicationAt);this.feedback.set('planned');},
   error:()=>this.feedback.set('error'),
  });
 }
 percent(count:number,total:number){return total?Math.floor(count*100/total):0;}
 async openApproval(){
  if(!this.canApprove()||this.busy())return;
  const summary=this.handoff(),p=this.selected();
  if(!summary||p?.status!=='CLOSED'||p.id!==summary.id)return;
  this.feedback.set(null);this.busy.set(true);
  try{
   const file=await this.renderReport(this.doc,summary,this.i18n.language()==='tr');
   if(!this.alive)return;
   if(!this.approval.openForApprovalPdf(file))throw new Error('approval draft unavailable');
   this.feedback.set('approval');
  }catch{if(this.alive)this.feedback.set('error');}
  finally{if(this.alive)this.busy.set(false);}
 }
 chosen(s:Survey){return s.options.find(o=>o.id===s.myOptionId)?.label??'';}
}
