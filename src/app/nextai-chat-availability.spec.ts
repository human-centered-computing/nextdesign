import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AiChatComponent } from '@platform/features/nextai/ai-chat.component';
import { ApiClient } from '@platform/core/http/api-client.service';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService } from '@platform/core/i18n/i18n.service';
afterEach(() => TestBed.resetTestingModule());
describe('NextAI provider selection', () => {
  it('defaults to confidential, keeps all models selectable, blocks unconfigured/incompatible sends, and tests without losing draft', async () => {
    const post = vi.fn((..._args:unknown[])=>of({text:'12',modelId:'qwen',connectionId:'llama-local',fallbackUsed:false}));
    const fixture = TestBed.configureTestingModule({imports:[AiChatComponent],providers:[
      {provide:ApiClient,useValue:{get:()=>of([
        {id:'gemini',name:'Gemini',enabled:false,local:false,connectionId:'gemini-api'},
        {id:'llama-confidential',name:'Local Strict',enabled:true,local:true,classification:'CONFIDENTIAL',modelId:'qwen-strict',connectionId:'llama-strict'},
        {id:'llama-public',name:'Local',enabled:true,local:true,publicOnly:true,classification:'PUBLIC',modelId:'qwen',connectionId:'llama-local'}
      ]),post}},
      {provide:AuthService,useValue:{hasPermission:()=>true}},
      {provide:I18nService,useValue:{translate:(key:string)=>key}}
    ]}).createComponent(AiChatComponent);
    fixture.detectChanges();await fixture.whenStable();fixture.detectChanges();
    const root:HTMLElement=fixture.nativeElement;
    const sel=root.querySelector('select')!;
    const buttons=root.querySelectorAll<HTMLButtonElement>('.privacy-key button');
    const c=fixture.componentInstance;
    expect(Array.from(buttons).map(b=>b.dataset['class'])).toEqual(['PUBLIC','INTERNAL','CONFIDENTIAL']);
    expect(buttons[2]!.getAttribute('aria-pressed')).toBe('true');
    expect(root.querySelector('.shield-key')?.textContent).toMatch(/Sıkı denetimli filtre|strictly controlled filtering/i);
    expect(Array.from(sel.options).map(o=>o.value)).toEqual(['','llama-confidential','llama-public','gemini']);
    expect(root.querySelectorAll('.provider-chip.provider-working').length).toBe(2);
    expect(root.querySelectorAll('.provider-chip.provider-pale').length).toBe(1);
    expect(root.querySelector('.privacy-controls')!.compareDocumentPosition(sel)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    c.selectProvider('gemini');fixture.detectChanges();
    expect(c.selectedProvider()?.id).toBe('gemini');
    c.text='Private draft stays here';c.send();c.testLocalExample();expect(post).not.toHaveBeenCalled();
    c.selectProvider('llama-public');expect(c.classification).toBe('CONFIDENTIAL');
    c.send();c.testLocalExample();expect(post).not.toHaveBeenCalled();
    c.providerId='';c.choosePublicLocal();expect(c.classification).toBe('CONFIDENTIAL');
    c.text='';fixture.detectChanges();
    c.selectProvider('llama-public');fixture.detectChanges();await fixture.whenStable();fixture.detectChanges();
    expect(c.classification).toBe('PUBLIC');expect(c.selectedProvider()?.id).toBe('llama-public');
    expect(Array.from(sel.options).map(o=>o.value)).toEqual(['','llama-confidential','llama-public','gemini']);
    expect(root.querySelectorAll('.provider-chip.provider-working').length).toBe(2);
    expect(root.querySelectorAll('.provider-chip.provider-pale').length).toBe(1);
    expect(root.querySelector('.shield-key')?.textContent).toMatch(/Kapalı|Off/);
    expect(post).not.toHaveBeenCalled();
    c.text='Draft remains on screen';fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.local-test')!.click();fixture.detectChanges();
    expect(post).toHaveBeenCalledOnce();
    expect(post.mock.calls[0]).toEqual(expect.arrayContaining(['nextai/gateway/v1/providers/llama-public/synthetic-test',{}]));
    expect(c.text).toBe('Draft remains on screen');expect(c.classification).toBe('PUBLIC');
    expect(root.querySelector('.test-example')?.textContent).toMatch(/Local · 12 · (Test geçti|Test passed)/);
    c.clear();fixture.detectChanges();expect(c.classification).toBe('CONFIDENTIAL');
  });
});
