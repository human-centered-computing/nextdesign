import { afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, inject, viewChild } from '@angular/core';
import { ApprovalDraftService } from './approval-draft.service';
import { NextApprovalPage } from './nextapproval.page';

@Component({
  selector:'nd-approval-tools-inline',standalone:true,imports:[NextApprovalPage],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <section id="approval-tools-inline" aria-labelledby="approval-tools-heading">
      <header><h3 #heading id="approval-tools-heading" tabindex="-1">{{approvalIntent() ? 'Belgeyi onaya gönder' : 'Belgeyi imzaya gönder'}}</h3>
        <button type="button" (click)="dismiss()" [disabled]="page()?.submitting()">Kapat</button>
      </header>
      @if(drafts.draft();as draft){<nd-nextapproval [toolsDraft]="draft"/>}
    </section>`,
  styles:[`
    section{border-block-start:1px solid var(--nd-border);padding-block:1rem}
    header{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding-inline:clamp(1rem,4vw,2.5rem)}
    h3{margin:0;scroll-margin-top:calc(var(--nd-topbar-h,4rem) + var(--nd-pinned-menu-size,0px) + 1rem)}
    button{font:inherit;padding:.45rem .75rem;color:inherit;background:transparent;border:1px solid var(--nd-border);border-radius:.45rem;cursor:pointer}
  `]
})
export class ApprovalToolsInline {
  readonly drafts=inject(ApprovalDraftService);
  readonly approvalIntent=computed(()=>{
    const draft=this.drafts.draft();
    return draft?.source==='upload'&&draft.intent==='approval';
  });
  readonly page=viewChild(NextApprovalPage);
  private readonly heading=viewChild.required<ElementRef<HTMLElement>>('heading');
  constructor(){afterNextRender(()=>this.heading().nativeElement.focus());}
  dismiss(){
    if(this.page()?.submitting())return;
    const opener=document.querySelector<HTMLButtonElement>('#approval-tools-upload');
    this.drafts.close();
    opener?.focus();
  }
}
