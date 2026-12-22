import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@platform/core/auth/auth.service';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { DOCUMENT_REF_DRAG } from '../../nextdesign/documents/document-reference-drag';
import { ApprovalDraftService } from './approval-draft.service';
import { NextApprovalPage } from './nextapproval.page';

const doc={
  objectId:'c088da87-c2ee-4368-8a8c-1db90132b764',version:'9b14abdb-624a-4d56-a737-84ac82eadac9',
  name:'Örnek.pdf',size:2048,createdAt:1797789600000,mediaType:'application/pdf',state:'ready',
};
function dispatchDrag(target:Element,type:string,transfer:object){
  const event=new Event(type,{bubbles:true,cancelable:true});
  Object.defineProperty(event,'dataTransfer',{value:transfer});
  target.dispatchEvent(event);
  return event;
}
async function setup(status:typeof doc=doc,paged=false, approvalPdf?:File){
  const fetcher=vi.fn(async(path:string)=>{
    if(path.endsWith('/session'))return Response.json({subject:'demo',storageAvailable:true});
    if(path.endsWith('/requests'))return Response.json([]);
    if(path.includes('/search?')){
      const second={...doc,objectId:'ccaf8028-4799-458b-a109-6da76b0c1f18',name:'İkinci.pdf'};
      const params=new URL(path,'http://local').searchParams;
      if(paged&&params.get('offset')==='50')return Response.json({items:[second]});
      return Response.json({items:[doc],...(paged&&!params.get('q')?{nextOffset:50}:{})});
    }
    if(path.endsWith('/status'))return Response.json(status);
    throw Error('unexpected request');
  });
  vi.stubGlobal('fetch',fetcher);
  TestBed.configureTestingModule({imports:[NextApprovalPage],providers:[
    provideRouter([]),{provide:AuthService,useValue:{getAccessToken:async()=> 'test',user:()=>({id:'demo'})}},
  ]});
  const fixture=TestBed.createComponent(NextApprovalPage);
  if(approvalPdf){
    const drafts=TestBed.inject(ApprovalDraftService);
    expect(drafts.openForApprovalPdf(approvalPdf)).toBe(true);
    fixture.componentRef.setInput('toolsDraft', drafts.draft());
  }
  await fixture.whenStable();
  fixture.detectChanges();
  const form=fixture.nativeElement.querySelector(approvalPdf ? 'form:has([name=title])' : '#approval-create form') as HTMLFormElement;
  return {fixture,form,fetcher};
}
afterEach(()=>{TestBed.resetTestingModule();vi.unstubAllGlobals();sessionStorage.removeItem('nextlife.workspace.detail-mode');});

describe('standalone approval document drop',()=>{
  it('opens a supplied PDF in a review-only draft with internal approval as the editable default',async()=>{
    const file=new File(['%PDF-example'],'Kapalı anket.pdf',{type:'application/pdf'});
    const {fixture,form,fetcher}=await setup(doc,false,file);
    const methods=form.querySelector<HTMLSelectElement>('[name=methods]')!;
    expect(methods.value).toBe('INTERNAL');
    expect([...methods.options].map(option=>option.value)).toEqual(['INTERNAL','ESIGN']);
    expect(form.querySelector<HTMLInputElement>('[name=title]')?.value).toBe('Kapalı anket');
    expect(fixture.componentInstance.pickedFile()).toBe(file);
    expect(form.querySelector('[type=submit]')?.textContent).toContain('PDF’yi onaya gönder');
    expect(fetcher.mock.calls.map(([path])=>path)).toEqual(['/api/nextapproval/session']);
  });
  it('refuses files outside the PDF draft contract without replacing the active draft',()=>{
    const drafts=new ApprovalDraftService();
    const good=new File(['%PDF-example'],'Anket.pdf',{type:'application/pdf'});
    expect(drafts.openForApprovalPdf(good)).toBe(true);
    for(const bad of [
      new File(['%PDF-example'],'Anket.txt',{type:'application/pdf'}),
      new File(['%PDF-example'],'Anket.pdf',{type:'text/plain'}),
      new File(['%PDF'],'Anket.pdf',{type:'application/pdf'}),
      new File([new Uint8Array(5_000_001)],'Anket.pdf',{type:'application/pdf'}),
    ]) expect(drafts.openForApprovalPdf(bad)).toBe(false);
    expect(drafts.draft()).toMatchObject({source:'upload',file:good,intent:'approval'});
  });
  it('shows additional guidance without replacing the draft or issuing requests',async()=>{
    const {fixture,form,fetcher}=await setup();
    const workspace=TestBed.inject(WorkspaceDetailService);
    const title=form.querySelector<HTMLInputElement>('[name=title]')!;
    const help=fixture.nativeElement.querySelector('.approval-mode-help') as HTMLElement;
    const action=form.querySelector('button[type=submit]');
    title.value='Taslak';
    title.dispatchEvent(new Event('input',{bubbles:true}));
    const calls=fetcher.mock.calls.length;
    for(const mode of ['simple','detailed','simple'] as const){
      workspace.setMode(mode);
      fixture.detectChanges();
      expect(help.hidden).toBe(mode==='simple');
      expect(form.querySelector('[name=title]')).toBe(title);
      expect(form.querySelector('button[type=submit]')).toBe(action);
      expect(title.value).toBe('Taslak');
    }
    expect(fetcher).toHaveBeenCalledTimes(calls);
  });
  it('resolves a dropped NextStorage version from the exact authorized status and shows its metadata',async()=>{
    const {fixture,form,fetcher}=await setup();
    const input=form.querySelector('input[type=file]')!;
    const data={types:[DOCUMENT_REF_DRAG],files:[],getData:()=>JSON.stringify({schema:1,objectId:doc.objectId,version:doc.version}),dropEffect:'none'};
    expect(dispatchDrag(input,'dragover',data).defaultPrevented).toBe(true);
    expect(dispatchDrag(input,'drop',data).defaultPrevented).toBe(true);
    await vi.waitFor(()=>expect(fixture.componentInstance.selectedDocument()).toBe(doc.objectId+':'+doc.version));
    fixture.detectChanges();
    expect(form.querySelector<HTMLInputElement>('[name=title]')?.value).toBe('Örnek');
    expect(form.querySelector('.picked-documents li')?.textContent).toContain('2.0 KiB');
    expect(form.querySelector<HTMLSelectElement>('[name=methods]')?.value).toBe('INTERNAL');
    const paths=fetcher.mock.calls.map(x=>x[0]);
    expect(paths).toContain('/api/nextstorage/personal/objects/'+doc.objectId+'/status');
    expect(paths.some(path=>path.includes('/search?'))).toBe(false);
  });
  it('does not bind a file whose server-verified media type is not a PDF',async()=>{
    const {fixture,form}=await setup({...doc,mediaType:'image/png',name:'Örnek.png'});
    const data={types:[DOCUMENT_REF_DRAG],files:[],getData:()=>JSON.stringify({schema:1,objectId:doc.objectId,version:doc.version})};
    dispatchDrag(form.querySelector('input[type=file]')!,'drop',data);
    await vi.waitFor(()=>expect(fixture.componentInstance.storagePickerError()).toContain('seçilemiyor'));
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedDocument()).toBe('');
    expect(form.querySelector('.picked-documents')).toBeNull();
    expect(form.querySelector<HTMLButtonElement>('[type=submit]')?.disabled).toBe(true);
  });
  it('renders shared search matches as selectable rows and confirms the chosen version',async()=>{
    const {fixture,form,fetcher}=await setup();
    const source=form.querySelector<HTMLSelectElement>('select[aria-label="Belge kaynağı"]')!;
    source.value='storage';
    source.dispatchEvent(new Event('change',{bubbles:true}));
    fixture.detectChanges();
    const picker=form.querySelector('nd-document-picker')!;
    await vi.waitFor(()=>{fixture.detectChanges();expect(picker.querySelectorAll('[role=option]')).toHaveLength(1);});
    expect(fetcher.mock.calls.some(([path])=>path.includes('scope=signature')&&new URL(path,'http://local').searchParams.get('q')==='')).toBe(true);
    const input=picker.querySelector('input')!;
    input.value='örnek';
    input.dispatchEvent(new Event('input',{bubbles:true}));
    fixture.detectChanges();
    const search=[...picker.querySelectorAll('button')].find(button=>button.textContent?.trim()==='Ara')!;
    expect(search.parentElement).toBe(input.parentElement);
    search.click();
    await vi.waitFor(()=>{fixture.detectChanges();expect(picker.querySelectorAll('[role=option]')).toHaveLength(1);});
    input.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}));
    const choose=new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true});
    expect(input.dispatchEvent(choose)).toBe(false);
    await vi.waitFor(()=>expect(fixture.componentInstance.selectedDocument()).toBe(doc.objectId+':'+doc.version));
    expect(fetcher.mock.calls.some(([path])=>path.includes('scope=signature')&&path.includes('q=%C3%B6rnek'))).toBe(true);
    expect(fetcher.mock.calls.filter(([path])=>path.endsWith('/requests'))).toHaveLength(1);
  });
  it('shows more eligible search results without replacing the first page',async()=>{
    const {fixture,form,fetcher}=await setup(doc,true);
    const source=form.querySelector<HTMLSelectElement>('select[aria-label="Belge kaynağı"]')!;
    source.value='storage';
    source.dispatchEvent(new Event('change',{bubbles:true}));
    fixture.detectChanges();
    const picker=form.querySelector('nd-document-picker')!;
    const more=()=>[...picker.querySelectorAll('button')].find(button=>button.textContent?.trim()==='Daha fazla göster');
    await vi.waitFor(()=>{fixture.detectChanges();expect(more()).toBeDefined();});
    more()!.click();
    await vi.waitFor(()=>{fixture.detectChanges();expect(picker.querySelectorAll('[role=option]')).toHaveLength(2);});
    expect(fetcher.mock.calls.some(([path])=>path.includes('offset=50'))).toBe(true);
    expect(more()).toBeUndefined();
  });
  it('takes a dropped local PDF without overwriting an edited title or submitting the request',async()=>{
    const {fixture,form,fetcher}=await setup();
    const title=form.querySelector<HTMLInputElement>('[name=title]')!;
    title.value='Elle yazılmış';
    title.dispatchEvent(new Event('input',{bubbles:true}));
    const file=new File(['%PDF-1.4'],'Yerel.pdf',{type:'application/pdf'});
    const data={types:['Files'],files:[file],getData:()=>'',dropEffect:'none'};
    dispatchDrag(form.querySelector('input[type=file]')!,'drop',data);
    fixture.detectChanges();
    expect(fixture.componentInstance.pickedFile()).toBe(file);
    expect(title.value).toBe('Elle yazılmış');
    expect(form.querySelector('.picked-documents strong')?.textContent).toBe('Yerel.pdf');
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
});
