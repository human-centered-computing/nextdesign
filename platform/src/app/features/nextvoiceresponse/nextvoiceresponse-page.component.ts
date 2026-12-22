import { StatusPanelComponent } from '../../shared/ui/status-panel.component';
import { AuthService } from '../../core/auth/auth.service';
import { VoiceProjectEvidenceComponent } from '../nextproject/voice-project-evidence.component';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { catchError, finalize, forkJoin, of } from 'rxjs';
import { I18nService } from '../../core/i18n/i18n.service';
import { ClipboardActionsComponent } from '../../shared/ui/clipboard-actions.component';
import { FeedbackDetail, FeedbackSummary } from '../nextvoice/nextvoice.service';
import { Membership, RepresentativesService } from './representatives.service';

@Component({
  selector:'app-nextvoiceresponse', standalone:true, imports:[StatusPanelComponent, FormsModule,RouterLink,ClipboardActionsComponent,VoiceProjectEvidenceComponent],
  templateUrl:'./nextvoiceresponse-page.component.html', styleUrl:'./nextvoiceresponse-page.component.css',
  changeDetection:ChangeDetectionStrategy.OnPush,
})
export class NextVoiceResponsePageComponent {
  private readonly auth=inject(AuthService,{optional:true});
  canLinkEvidence(){return this.auth?.hasPermission('nextvoice.center.view')&&this.auth.hasPermission('nextvoice.center.projects')&&this.auth.hasPermission('nextproject.view')&&this.auth.hasPermission('nextproject.update');}
  readonly i18n=inject(I18nService);
  private readonly api=inject(RepresentativesService);
  private readonly destroy=inject(DestroyRef);
  readonly memberships=signal<Membership[]>([]);
  readonly records=signal<FeedbackSummary[]>([]);
  readonly selected=signal<FeedbackDetail|null>(null);
  readonly operation=signal<'list'|'detail'|'send'|null>(null);
  readonly pending=computed(()=>this.operation()!==null);
  readonly listIssue=signal<'access'|'error'|null>(null);
  readonly unitIssue=signal(false);
  readonly detailIssue=signal(false);
  readonly sendIssue=signal<'conflict'|'error'|null>(null);
  readonly error=computed(()=>!!(this.listIssue()||this.unitIssue()||this.detailIssue()||this.sendIssue()));
  readonly saved=signal(false);
  readonly page=signal(0);
  readonly hasNext=signal(false);
  readonly total=signal<number|null>(null);
  readonly filter=signal('');
  readonly visibleRecords=computed(()=>{
    const query=this.filter().trim().toLocaleLowerCase(this.i18n.locale());
    return query ? this.records().filter(r=>[r.trackingNumber,r.title,r.assignment?.unitName??''].some(x=>x.toLocaleLowerCase(this.i18n.locale()).includes(query))) : this.records();
  });
  message='';
  private readonly drafts=new Map<string,string>();
  private fingerprint='';
  private key='';

  constructor(){this.load();}
  t(key:string){return this.i18n.translate('rep.'+key);}
  v(key:string){return this.i18n.translate('voice.'+key);}
  text(tr:string,en:string){return this.i18n.language()==='tr'?tr:en;}
  date(value:string){const date=new Date(value);return Number.isNaN(date.getTime())?'':new Intl.DateTimeFormat(this.i18n.locale(),{dateStyle:'medium',timeStyle:'short'}).format(date);}
  private denied(error:unknown){return error instanceof HttpErrorResponse&&[401,403,404].includes(error.status);}
  private keepDraft(){const record=this.selected();if(record){if(this.message.trim())this.drafts.set(record.id,this.message);else this.drafts.delete(record.id);}}
  load(page=0){
    if(this.pending()||page<0)return;
    this.keepDraft();this.selected.set(null);this.message='';this.saved.set(false);this.detailIssue.set(false);this.sendIssue.set(null);
    this.listIssue.set(null);this.unitIssue.set(false);this.operation.set('list');
    forkJoin({
      units:this.api.mine().pipe(catchError(()=>{this.unitIssue.set(true);return of([]);})),
      list:this.api.list(page).pipe(catchError((error:unknown)=>{this.listIssue.set(this.denied(error)?'access':'error');return of(null);})),
    }).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.operation.set(null))).subscribe(({units,list})=>{
      this.memberships.set(units.filter(unit=>unit.active));
      this.records.set(list?.items??[]);this.page.set(list?.page??page);this.hasNext.set(list?.hasNext??false);this.total.set(list?.total??null);
      if(this.listIssue()==='access')this.drafts.clear();
    });
  }
  select(id:string){
    if(this.pending())return;
    this.keepDraft();this.selected.set(null);this.message='';this.saved.set(false);this.detailIssue.set(false);this.sendIssue.set(null);this.operation.set('detail');
    this.api.detail(id).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.operation.set(null))).subscribe({
      next:record=>{this.selected.set(record);this.message=this.drafts.get(record.id)??'';},
      error:(error:unknown)=>{if(this.denied(error))this.drafts.delete(id);this.detailIssue.set(true);},
    });
  }
  refreshSelected(){const record=this.selected();if(record)this.select(record.id);}
  send(){
    const record=this.selected();const body=this.message.trim();
    if(this.pending()||!record||record.status!=='ASSIGNED'||this.sendIssue()==='conflict'||body.length<10||this.message.length>10000)return;
    const fingerprint=JSON.stringify([record.id,record.caseVersion,body]);
    if(fingerprint!==this.fingerprint){this.fingerprint=fingerprint;this.key=crypto.randomUUID();}
    this.operation.set('send');this.sendIssue.set(null);this.saved.set(false);
    this.api.support(record,body,this.key).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.operation.set(null))).subscribe({
      next:updated=>{this.selected.set(updated);this.records.update(items=>items.map(item=>item.id===updated.id?{...item,status:updated.status,caseVersion:updated.caseVersion}:item));this.drafts.delete(record.id);this.message='';this.saved.set(true);},
      error:(error:unknown)=>{
        if(this.denied(error)){this.selected.set(null);this.drafts.delete(record.id);this.message='';this.detailIssue.set(true);return;}
        this.sendIssue.set(error instanceof HttpErrorResponse&&error.status===409?'conflict':'error');
      },
    });
  }
}
