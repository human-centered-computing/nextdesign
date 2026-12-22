import { ComponentFixture,TestBed } from '@angular/core/testing';
import { afterEach,beforeEach,describe,expect,it,vi } from 'vitest';
import { of,throwError,Subject } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextOrgPageComponent } from './nextorg-page.component';
import { Institution,OrgUnit,NextOrgService } from './nextorg.service';
const institution:Institution={id:'institution-a',name:'Synthetic institution',key:'synthetic',domain:'example.invalid',website:null,active:true,version:0};
const parent:OrgUnit={id:'parent',institutionId:institution.id,name:'Academic units',parentId:null,category:'ACADEMIC',kind:'CATEGORY',selectable:false,sourceUrl:null,active:true,version:0};
const child:OrgUnit={...parent,id:'child',name:'Synthetic faculty',parentId:parent.id,kind:'UNIT',selectable:true};
describe('NextOrg institution management',()=>{
 let fixture:ComponentFixture<NextOrgPageComponent>;let permissions:Set<string>;
 let api:{institutions:ReturnType<typeof vi.fn>;units:ReturnType<typeof vi.fn>;saveInstitution:ReturnType<typeof vi.fn>;saveUnit:ReturnType<typeof vi.fn>;state:ReturnType<typeof vi.fn>;delete:ReturnType<typeof vi.fn>};
 beforeEach(async()=>{
  localStorage.clear();permissions=new Set(['nextorg.view']);
  api={institutions:vi.fn(()=>of([institution])),units:vi.fn(()=>of([parent,child])),saveInstitution:vi.fn(()=>of(institution)),saveUnit:vi.fn(()=>of(child)),state:vi.fn(()=>of({})),delete:vi.fn(()=>of({}))};
  TestBed.configureTestingModule({imports:[NextOrgPageComponent],providers:[{provide:NextOrgService,useValue:api},{provide:AuthService,useValue:{hasPermission:(permission:string)=>permissions.has(permission)}}]});
  fixture=TestBed.createComponent(NextOrgPageComponent);fixture.detectChanges();await fixture.componentInstance.ready;await fixture.whenStable();fixture.detectChanges();
 });
 afterEach(()=>{TestBed.resetTestingModule();localStorage.clear();document.documentElement.dir='ltr';});
 it('loads the selected institution and renders the hierarchy',()=>{
  expect(api.units).toHaveBeenCalledWith(institution.id);expect(fixture.nativeElement.textContent).toContain(child.name);
  expect(fixture.componentInstance.rows().map(row=>row.depth)).toEqual([0,1]);
 });
 it('collapses and expands a branch without changing the selected unit',()=>{
  const page=fixture.componentInstance;page.choose(child);
  const toggle=fixture.nativeElement.querySelector('.branch-toggle') as HTMLButtonElement;
  toggle.click();fixture.detectChanges();
  expect(page.rows().map(row=>row.unit.id)).toEqual([parent.id]);
  expect(toggle.getAttribute('aria-expanded')).toBe('false');expect(page.selected()?.id).toBe(child.id);
  toggle.click();fixture.detectChanges();expect(page.rows().map(row=>row.unit.id)).toEqual([parent.id,child.id]);
 });
 it('finds descendants inside collapsed branches and restores collapse after searching',()=>{
  const page=fixture.componentInstance;page.toggleBranch(parent.id);page.query='Synthetic faculty';
  expect(page.rows().map(row=>row.unit.id)).toContain(child.id);
  page.query='';expect(page.rows().map(row=>row.unit.id)).toEqual([parent.id]);
 });
 it('does not expose or execute mutation actions for view-only users',async()=>{
  fixture.componentInstance.choose(child);fixture.componentInstance.open('unit',true);await fixture.componentInstance.save();await fixture.componentInstance.state(child);fixture.componentInstance.confirm('unit');await fixture.componentInstance.remove();fixture.detectChanges();
  expect(fixture.componentInstance.editor).toBeNull();expect(api.saveUnit).not.toHaveBeenCalled();expect(api.state).not.toHaveBeenCalled();expect(api.delete).not.toHaveBeenCalled();expect(fixture.nativeElement.querySelector('.danger')).toBeNull();
 });
 it('creates a child with institution binding and no client-supplied ownership or state',async()=>{
  permissions.add('nextorg.create');const page=fixture.componentInstance;page.choose(parent);page.open('unit');page.draft.name='New unit';await page.save();
  expect(api.saveUnit).toHaveBeenCalledWith(institution.id,expect.objectContaining({name:'New unit',parentId:parent.id}),undefined);
  const payload=api.saveUnit.mock.calls[0][1];expect(payload.active).toBeUndefined();expect(payload.institutionId).toBeUndefined();
 });
 it('keeps the edit draft after a stale-version conflict',async()=>{
  permissions.add('nextorg.update');api.saveUnit.mockReturnValue(throwError(()=>new HttpErrorResponse({status:409})));const page=fixture.componentInstance;page.choose(child);page.open('unit',true);page.draft.name='My pending edit';await page.save();fixture.detectChanges();
  expect(page.draft.name).toBe('My pending edit');expect(page.editor).toBe('unit');expect(page.error()).toBeTruthy();expect(api.saveUnit.mock.calls[0][2].version).toBe(child.version);
 });
 it('requires inactive state and exact-name confirmation before permanent deletion',async()=>{
  permissions.add('nextorg.delete');const page=fixture.componentInstance;page.choose(child);page.confirm('unit');page.confirmation=child.name;await page.remove();expect(api.delete).not.toHaveBeenCalled();
  const passive={...child,active:false,version:1};page.choose(passive);page.confirm('unit');page.confirmation='wrong';await page.remove();expect(api.delete).not.toHaveBeenCalled();page.confirmation=passive.name;await page.remove();expect(api.delete).toHaveBeenCalledWith(institution,passive);
 });
 it('blocks duplicate writes while a request is pending',async()=>{
  permissions.add('nextorg.create');const pending=new Subject<OrgUnit>();api.saveUnit.mockReturnValue(pending);const page=fixture.componentInstance;page.open('unit');page.draft.name='Pending';const first=page.save();await page.save();expect(api.saveUnit).toHaveBeenCalledTimes(1);pending.next(child);pending.complete();await first;
 });
 it('shows more unit context in Detailed without replacing an edit draft or hiding actions', async()=>{
  permissions.add('nextorg.update');
  const page=fixture.componentInstance;
  page.choose(child);
  page.open('unit',true);
  fixture.detectChanges();
  await fixture.whenStable();
  const host=fixture.nativeElement as HTMLElement;
  const frame=host.parentElement!;
  const detail=host.querySelector<HTMLElement>('.detail .org-extended-detail')!;
  const input=host.querySelector<HTMLInputElement>('input[name=name]')!;
  input.value='Kept across mode switch';
  input.dispatchEvent(new Event('input',{bubbles:true}));
  expect(getComputedStyle(detail).display).toBe('none');
  expect(host.querySelector('.detail .actions button')).not.toBeNull();
  try {
   frame.classList.add('nd-workspace-detailed');
   fixture.detectChanges();
   expect(getComputedStyle(detail).display).toBe('grid');
   expect(detail.textContent).toContain(parent.name);
   expect(host.querySelector('input[name=name]')).toBe(input);
   expect(page.draft.name).toBe('Kept across mode switch');
   expect(api.saveUnit).not.toHaveBeenCalled();
  } finally {frame.classList.remove('nd-workspace-detailed');}
 });
 it('shows failure distinctly from an empty directory',async()=>{
  api.units.mockReturnValue(throwError(()=>new HttpErrorResponse({status:503})));await fixture.componentInstance.load();fixture.detectChanges();expect(fixture.nativeElement.querySelector('[role=alert]')).not.toBeNull();expect(fixture.componentInstance.units()).toEqual([]);
 });
 it('renders all four languages and Arabic direction',()=>{
  for(const language of ['en','tr','de','ar'] as const){TestBed.inject(I18nService).setLanguage(language);fixture.detectChanges();expect(fixture.nativeElement.querySelector('h1').textContent).not.toContain('org.');}
  expect(document.documentElement.dir).toBe('rtl');
 });
});
