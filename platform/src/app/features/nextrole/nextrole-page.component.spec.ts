import { TestBed } from '@angular/core/testing';
import { afterEach,describe,expect,it,vi } from 'vitest';
import { WorkspaceDetailService } from '../../../../../src/app/nextdesign/services/workspace-detail.service';
import { NextRolePageComponent } from './nextrole-page.component';
import { NextRoleService } from './nextrole.service';
import { NextRoleRole, NextRoleApplicationAccess, NextRolePermissionMap } from './nextrole.models';
describe('NextRole module-scoped selection',()=>{
 afterEach(()=>TestBed.resetTestingModule());
 function page(){TestBed.configureTestingModule({providers:[{provide:NextRoleService,useValue:{}}]});return TestBed.runInInjectionContext(()=>new NextRolePageComponent());}
 function role(code:string,applicationCode:string):NextRoleRole{return {code,applicationCode,name:code,description:'synthetic',applicationName:applicationCode,riskLevel:'LOW',approvalRequired:false};}
 it('keeps portal roles out of another module assignment list',()=>{
  const instance=page();instance.roles.set([role('NEXTLIFE_ADMIN','nextlife'),role('nextorg.view','nextorg')]);instance.assignmentApplication='nextorg';expect(instance.assignmentRoleOptions().map(r=>r.code)).toEqual(['nextorg.view']);
 });
 it('shows separately registered planned modules without OIDC client duplicates',()=>{
  const instance=page();instance.roles.set([role('nextledger.view','nextledger'),role('nextorg.view','nextorg')]);instance.applications.set([{code:'nextledger',name:'NextLedger',icon:'LE',readiness:'PLANNED'},{code:'nextorg',name:'NextOrg',icon:'OR'}]);expect(instance.assignmentApplicationOptions().map(a=>a.code)).toEqual(['nextledger','nextorg']);
 });
 it('resets a stale role when the selected module changes',()=>{
  const instance=page();instance.roles.set([role('nextorg.view','nextorg')]);instance.assignmentApplication='nextorg';instance.assignmentRoleCode='NEXTLIFE_ADMIN';instance.syncAssignmentRole();expect(instance.assignmentRoleCode).toBe('nextorg.view');
 });
});

describe('NextRole readable access states',()=>{
  afterEach(()=>TestBed.resetTestingModule());
  it('retains the assignment form and warnings when switching information density',()=>{
    TestBed.configureTestingModule({imports:[NextRolePageComponent],providers:[{provide:NextRoleService,useValue:{}}]});
    const fixture=TestBed.createComponent(NextRolePageComponent);
    const page=fixture.componentInstance;
    vi.spyOn(page,'refresh').mockImplementation(()=>{});
    const mode=TestBed.inject(WorkspaceDetailService);
    mode.setMode('simple');
    page.tab.set('assign');
    page.assignmentTargetType='GROUP';
    page.assignmentReason='Gerekçe korunur';
    fixture.detectChanges();
    const host=fixture.nativeElement as HTMLElement;
    const reason=host.querySelector('textarea');
    expect(host.querySelector('.role-mode-guidance')?.hasAttribute('hidden')).toBe(true);
    expect(host.querySelector('.group-impact')?.textContent).toContain('tüm grup üyelerini');
    mode.setMode('detailed');fixture.detectChanges();
    expect(host.querySelector('.role-mode-guidance')?.hasAttribute('hidden')).toBe(false);
    expect(host.querySelector('textarea')).toBe(reason);
    expect(page.assignmentReason).toBe('Gerekçe korunur');
    expect(host.querySelector('.group-impact')?.textContent).toContain('tüm grup üyelerini');
    mode.setMode('simple');
  });
  it('labels all three states without color, and discerns selection from access',()=>{
    TestBed.configureTestingModule({imports:[NextRolePageComponent],providers:[{provide:NextRoleService,useValue:{}}]});
    const fixture=TestBed.createComponent(NextRolePageComponent);
    const page=fixture.componentInstance;
    vi.spyOn(page,'refresh').mockImplementation(()=>{});
    const apps:NextRoleApplicationAccess[]=['ACTIVE','NO_ACCESS','LIMITED'].map((status,index)=>({
      code:String(index),name:'Test '+index,icon:'T',status:status as NextRoleApplicationAccess['status'],
      accessLabel:'Sentetik',permissions:[],roles:[]
    }));
    const map:NextRolePermissionMap={targetId:'synthetic',targetType:'USER',targetLabel:'Test',targetSubtitle:'',
      directRoles:[],inheritedRoles:[],applications:apps,effectivePermissions:[],risks:[],auditEvents:[]};
    page.userMap.set(map);
    page.selectedApplication.set(apps[0]);
    fixture.detectChanges();
    const root=fixture.nativeElement as HTMLElement;
    const cards=[...root.querySelectorAll<HTMLButtonElement>('.app')];
    expect(cards.map(card=>card.getAttribute('aria-pressed'))).toEqual(['true','false','false']);
    expect(cards.map(card=>card.querySelector('.access-tag')?.textContent?.trim())).toEqual([
      '✓ Aktif · Erişim var','— Pasif · Erişim yok','◐ Sınırlı erişim'
    ]);
    expect(cards[1].disabled).toBe(false);
    cards[1].click();
    fixture.detectChanges();
    expect(cards[1].textContent).toContain('Seçili');
    expect(cards[1].textContent).toContain('Pasif · Erişim yok');
    expect(root.querySelector('.tabs button[aria-pressed="true"]')?.textContent).toContain('Kullanıcı Yetki Haritası');
    expect(page.accessState('unavailable' as NextRoleApplicationAccess['status']).label).toBe('Erişim doğrulanamadı');
  });
});
