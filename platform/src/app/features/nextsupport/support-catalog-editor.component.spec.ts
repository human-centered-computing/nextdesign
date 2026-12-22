import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';
import { SupportCatalogEditorComponent } from './support-catalog-editor.component';

describe('Editable support catalog', () => {
  function setup(edit=true){
    const api={get:vi.fn((path:string)=>of(path.endsWith('/modules')
      ? [{id:'nextvoice',name:'NextVoice'},{id:'nextnotify',name:'NextNotify'}]
      : {text:'Existing text',revision:3,updatedAt:null})),
      put:vi.fn(()=>of({text:'New support text',revision:4,updatedAt:null}))};
    TestBed.configureTestingModule({imports:[SupportCatalogEditorComponent],providers:[
      {provide:ApiClient,useValue:api},
      {provide:AuthService,useValue:{user:()=>({realmRoles:edit?['nextsupport.view','nextsupport.update']:['nextsupport.view']})}},
    ]});
    const f=TestBed.createComponent(SupportCatalogEditorComponent);
    f.detectChanges();
    return {api,c:f.componentInstance};
  }
  it('saves only the selected module with its loaded revision and separates the next module',()=>{
    const {api,c}=setup();
    c.select('nextvoice');
    c.draft='New support text';
    c.select('nextnotify');
    expect(c.module()).toBe('nextvoice');
    c.save();
    expect(api.put).toHaveBeenCalledWith('nextsupport/online/nextvoice/catalog',{text:'New support text',revision:3});
    expect(c.revision()).toBe(4);
    c.select('nextnotify');
    expect(c.module()).toBe('nextnotify');
    expect(c.draft).toBe('Existing text');
  });
  it('keeps a draft on revision conflict and does not fetch for read-only users',()=>{
    const {c,api}=setup();
    api.put.mockReturnValueOnce(throwError(()=>({status:409})));
    c.select('nextvoice');
    c.draft='Do not overwrite';
    c.save();
    expect(c.draft).toBe('Do not overwrite');
    expect(c.status()).toContain('başka bir oturumda');
  });
  it('does not fetch or edit for a read-only account',()=>{
    const {c,api}=setup(false);
    expect(c.canEdit()).toBe(false);
    expect(api.get).not.toHaveBeenCalled();
    expect(api.put).not.toHaveBeenCalled();
  });
});
