import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ShellComponent } from './shell.component';
import { ThemeService } from '../services/theme.service';
import { I18nService } from '../services/i18n.service';
import { ModuleCatalogService } from '../services/module-catalog.service';
import { AuthSessionService } from '../services/auth-session.service';
import { NextLifePortalApiService } from '../services/nextlife-portal-api.service';
import { NextNotifyService } from '@platform/features/nextnotify/nextnotify.service';
afterEach(()=>TestBed.resetTestingModule());
describe('module context across contribution and result pages',()=>{
 it('keeps the selected module when opening its contributions or results',()=>{
  const navigateByUrl=vi.fn();
  const routerEvents=new Subject();
  const routeData: Record<string, unknown> = { sharedWorkSurface: true };
  const mode=signal<'light'|'dark'|'high-contrast'>('light');
  const customSurface=signal('');
  const messagePermission=signal(false);
  const admin=signal(false);
  const authUrl=signal('http://nextlife.localhost/id/');
  const realm=signal('nextlife');
  TestBed.configureTestingModule({imports:[ShellComponent],providers:[
   {provide:Router,useValue:{url:'/nextai',events:routerEvents,navigateByUrl,routerState:{snapshot:{root:{firstChild:{data:routeData}}}}}},
   {provide:ThemeService,useValue:{setMobileSidebarOpen:vi.fn(),mode,brand:signal('nextlife'),bgPattern:signal('solid'),visualFilter:signal('none'),customBg:signal(''),customSurface}},{provide:I18nService,useValue:{}},
   {provide:ModuleCatalogService,useValue:{findById:(id:string)=>['nextai','nextvoice'].includes(id)?{id,name:id,route:'/'+id,icon:id==='nextvoice'?'VC':'AI',sectionKey:'nav.section.analysis'}:undefined}},
   {provide:AuthSessionService,useValue:{authenticated:()=>true,authUrl,realm,hasPermission:(permission:string)=>permission==='nextlife.admin' ? admin() : permission==='nextmessage.view' && messagePermission()}},{provide:NextLifePortalApiService,useValue:{bootstrap:vi.fn()}},
   {provide:NextNotifyService,useValue:{unread:signal(0)}}
  ]}).overrideComponent(ShellComponent,{set:{template:'',imports:[]}});
  const shell=TestBed.createComponent(ShellComponent).componentInstance;
  expect(shell.sharedWorkSurface()).toBe(true);
  expect(shell.warmWorkSurface()).toBe(true);
  mode.set('dark'); expect(shell.warmWorkSurface()).toBe(false);
  mode.set('high-contrast'); expect(shell.warmWorkSurface()).toBe(false);
  mode.set('light'); customSurface.set('#fff'); expect(shell.warmWorkSurface()).toBe(false);
  customSurface.set(''); delete routeData['sharedWorkSurface'];
  routerEvents.next(new NavigationEnd(1, '/home/403', '/home/403'));
  expect(shell.sharedWorkSurface()).toBe(false);
  expect(shell.warmWorkSurface()).toBe(false);
  routeData['sharedWorkSurface']=true;
  routerEvents.next(new NavigationEnd(2, '/nextproject', '/nextproject'));
  expect(shell.warmWorkSurface()).toBe(true);
  expect(shell.identityAccountUrl()).toBe('http://nextlife.localhost/id/realms/nextlife/account/');
  authUrl.set('https://nextid.harran.edu.tr');
  realm.set('harranuniversity');
  expect(shell.identityAccountUrl()).toBe('https://nextid.harran.edu.tr/realms/harranuniversity/account/');
  expect(shell.showCoreSetup()).toBe(false);
  admin.set(true);
  expect(shell.showCoreSetup()).toBe(true);
  shell.currentPath.set('/module-contributions/nextai?project=example');expect(shell.activeModule()?.id).toBe('nextai');expect(shell.footerModuleId()).toBe('nextai');
  shell.currentPath.set('/module-results/nextvoice');expect(shell.activeModule()?.id).toBe('nextvoice');expect(shell.footerModuleId()).toBe('nextvoice');expect(shell.activeModule()?.icon).toBe('VC');
  expect(shell.documentationUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport/nextvoice');
  expect(shell.onlineSupportUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport?help=new&module=nextvoice');
  shell.currentPath.set('/nextsupport?help=new&module=nextai');expect(shell.onlineSupportUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport?help=new&module=nextai');
  shell.currentPath.set('/nextsupport/nextai?help=guide');expect(shell.documentationUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport/nextai');
  shell.currentPath.set('/nextsupport/unknown');expect(shell.documentationUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport');
  shell.currentPath.set('/home');expect(shell.footerModuleId()).toBe('nextlife');expect(shell.activeModule()?.icon).toBe('NL');
  shell.currentPath.set('/nextdesign');expect(shell.activeModule()?.icon).toBe('ND');
  shell.currentPath.set('/module-results/unknown');expect(shell.activeModule()).toBeNull();
  for (const id of ['nextcode','nextdeveloper','nextcontribution','nextledger']) {
   expect(shell.moduleMenuHref(id,'/'+id)).toBe('/'+id+'/');
   const nativeClick=new MouseEvent('click',{cancelable:true});shell.navigateModuleMenu(nativeClick,id,'/'+id);expect(nativeClick.defaultPrevented).toBe(false);
  }
  expect(navigateByUrl).not.toHaveBeenCalled();
  shell.openMessages();expect(shell.messageDrawerOpen()).toBe(false);
  messagePermission.set(true);
  shell.openNotifications();shell.openMessages();
  expect(shell.activityDrawerOpen()).toBe(false);
  expect(shell.messageDrawerOpen()).toBe(true);
  shell.openNotifications();
  expect(shell.messageDrawerOpen()).toBe(false);
  expect(shell.activityDrawerOpen()).toBe(true);
  const angularClick=new MouseEvent('click',{cancelable:true});shell.navigateModuleMenu(angularClick,'nextvoice','/nextvoice');expect(angularClick.defaultPrevented).toBe(true);expect(navigateByUrl).toHaveBeenCalledWith('/nextvoice');
 });
});
