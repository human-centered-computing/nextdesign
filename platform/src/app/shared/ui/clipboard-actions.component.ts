import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';

@Component({
 selector: 'nd-clipboard-actions', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
 template: `  <div class="clipboard-actions">
   <button type="button" class="clipboard-action" data-testid="copy-draft" [disabled]="!value() || locked()" (click)="copyDraft()"
    [attr.aria-label]="turkish()?'Mesajı kopyala':'Copy message'" [title]="turkish()?'Mesajı kopyala':'Copy message'">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>
   </button>
   <button type="button" class="clipboard-action" data-testid="paste-draft" [disabled]="locked()" (click)="pasteDraft()"
    [attr.aria-label]="turkish()?'Mesajın sonuna yapıştır':'Paste at end of message'" [title]="turkish()?'Mesajın sonuna yapıştır':'Paste at end of message'">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M12 11v6m-3-3h6"/></svg>
   </button>
  </div>
  <span class="clipboard-feedback" role="status">{{feedback()}}</span>`,
 styles: [`
  :host{display:inline-flex;align-items:center;gap:.45rem}
  .clipboard-actions{display:flex;gap:.35rem}
  .clipboard-action{display:grid;place-items:center;inline-size:40px;block-size:40px;padding:0;border:1px solid var(--nd-border,#9ca3af);border-radius:.5rem;background:var(--nd-surface,Canvas);color:inherit;cursor:pointer}
  .clipboard-action:disabled{opacity:.45;cursor:default}
  .clipboard-action svg{inline-size:20px;block-size:20px}
  .clipboard-action:focus-visible{outline:2px solid var(--nd-primary,#08777a);outline-offset:2px}
  .clipboard-feedback{font-size:.8rem}
 `],
})
export class ClipboardActionsComponent {
 readonly field=input.required<HTMLTextAreaElement>();
 readonly value=input.required<string>();
 readonly locked=input(false);
 readonly valueChange=output<string>();
 readonly feedback=signal('');
 turkish(){return typeof document !== 'undefined' && /^tr(?:-|$)/i.test(document.documentElement.lang);}
 async copyDraft(){
  if(this.locked()||!this.value())return;
  try{await navigator.clipboard.writeText(this.value());this.feedback.set(this.turkish()?'Kopyalandı':'Copied');}
  catch{this.feedback.set(this.turkish()?'Kopyalanamadı':'Could not copy');}
 }
 async pasteDraft(){
  if(this.locked())return;
  try{
   const pasted=(await navigator.clipboard.readText()).replace(/\r\n?/g,'\n');
   if(this.locked()||!pasted)return;
   const field=this.field();
   const next=this.value()+pasted;
   if(field.maxLength>=0&&next.length>field.maxLength){
    this.feedback.set(this.turkish()?'Metin sınırı aşılıyor':'Text limit exceeded');
    return;
   }
   this.valueChange.emit(next);
   field.value=next;
   field.focus();
   field.setSelectionRange(next.length,next.length);
   this.feedback.set(this.turkish()?'Sona eklendi':'Appended');
  }catch{this.feedback.set(this.turkish()?'Panoya erişilemedi; ⌘V veya Ctrl+V kullanın.':'Clipboard unavailable; use ⌘V or Ctrl+V.');}
 }
}
