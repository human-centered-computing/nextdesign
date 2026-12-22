import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { searchKey } from '../services/search-normalization';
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
  const messagePermission=signal(false);
  const voiceCenterPermission=signal(false);
  const voiceRepresentativesPermission=signal(false);
  const aiPermission=signal(false);
  const projectPermission=signal(true);
  const supportPermission=signal(false);
  const signedIn=signal(true);
  const lang=signal<"tr" | "en">("tr");
  const menu=signal<"start"|"end">("start");
  const panel=signal<"left"|"right">("right");
  const collapsed=signal(false);
  const toolsPanel=signal<"left"|"right">("left");
  const admin=signal(false);
  const active=signal<ReadonlySet<string>>(new Set());
  const authUrl=signal("http://nextlife.localhost/id/");
  const realm=signal("nextlife");
  TestBed.configureTestingModule({imports:[ShellComponent],providers:[
   {provide:Router,useValue:{url:'/nextai',events:routerEvents,navigateByUrl,config:[{component:ShellComponent,children:[{path:'nextteach/:lessonModuleId'},{path:'nextvoicecenter'},{path:'nextvoiceresponse'},{path:'nextvoice/islevler'},{path:'nextvoicecenter/temsilci-atama'},{path:'nextvoicecenter/ayarlar'},{path:'nextvoicecenter/otomatik-geri-bildirim'},{path:'nextvoicecenter/hazir-karekodlar'},...['uygulama','kanit-ve-etki','mali-yonetim','fon-destegi'].map(segment=>({path:'nextproject/'+segment}))]}]}},
   {provide:ThemeService,useValue:{setMobileSidebarOpen:vi.fn(),sidebarPosition:menu,sharedPanelSide:panel,sidebarCollapsed:collapsed,panelSide:(id:string)=>id==="tools"?toolsPanel():panel()}},{provide:I18nService,useValue:{lang,dir:()=> "ltr"}},
   {provide:ModuleCatalogService,useValue:{confirmedActiveModules:active,findById:(id:string)=>['nextai','nextvoice','nextvoicecenter','nextvoiceresponse','nextorg','nextproject'].includes(id)?{id,name:id,route:'/'+id,icon:id==='nextvoice'?'VC':'AI',sectionKey:'nav.section.analysis'}:undefined}},
   {provide:AuthSessionService,useValue:{authenticated:signedIn,authUrl,realm,hasPermission:(permission:string)=>["nextlife.admin","nextdesign.view"].includes(permission) ? admin() : permission==="nextvoice.center.view" ? voiceCenterPermission() : permission==="nextvoice.center.representatives" ? voiceRepresentativesPermission() : permission==="nextproject.view" ? projectPermission() : permission==="nextmessage.view" ? messagePermission() : permission==="nextsupport.view" ? supportPermission() : permission==="nextai.view" && aiPermission()}},{provide:NextLifePortalApiService,useValue:{bootstrap:vi.fn()}},
   {provide:NextNotifyService,useValue:{unread:signal(0)}}
  ]}).overrideComponent(ShellComponent,{set:{template:'',imports:[]}});
  const shell=TestBed.createComponent(ShellComponent).componentInstance;
  expect(shell.identityAccountUrl()).toBe('http://nextlife.localhost/id/realms/nextlife/account/');
  expect(shell.workspaceTrainingAvailable()).toBe(true);
  shell.currentPath.set('/nextorg?private=draft');
  expect(shell.workspaceHelp()?.id).toBe('nextorg');
  const supportDialog={open:false,showModal:vi.fn()} as unknown as HTMLDialogElement;
  shell.openSupportTools(supportDialog,'nextorg');
  expect(supportDialog.showModal).not.toHaveBeenCalled();
  supportPermission.set(true);
  shell.openSupportTools(supportDialog,'nextorg');
  expect(shell.supportToolsModule()).toBe('nextorg');
  expect(supportDialog.showModal).toHaveBeenCalledOnce();
  shell.supportToolsOpen.set(false);
  shell.currentPath.set('/nextai');

  shell.humanAiOpen.set(false);
  shell.toggleHumanAi();
  expect(shell.humanAiOpen()).toBe(false);
  aiPermission.set(true);
  shell.toggleHumanAi();
  expect(shell.humanAiOpen()).toBe(true);
  expect(shell.humanAiActivated()).toBe(true);
  shell.currentPath.set('/nextvoice');
  expect(shell.humanAiOpen()).toBe(true);
  expect(shell.humanAiWorkspace().title).toBe('nextvoice');
  expect(shell.workspaceSections().map(item=>item.label)).toEqual(['NextVoiceResponse','İşlevler']);
  expect(shell.matchesSidebarModule('nextvoicecenter','nextvoice','NextVoice','','')).toBe(false);
  voiceCenterPermission.set(true);
  expect(shell.workspaceSections().map(item=>item.label)).toEqual(['NextVoiceCenter','NextVoiceResponse','İşlevler','Karekod Tasarımı','Hazır Karekodlar','Ayarlar']);
  expect(shell.matchesSidebarModule('nextvoicecenter','nextvoice','NextVoice','','')).toBe(true);
  shell.currentPath.set('/nextvoiceresponse');
  expect(shell.workspaceOverview()?.route).toBe('/nextvoice');
  expect(shell.workspaceSections().map(item=>item.label)).toEqual(['NextVoiceCenter','NextVoiceResponse','İşlevler','Karekod Tasarımı','Hazır Karekodlar','Ayarlar']);
  shell.currentPath.set('/nextvoicecenter');
  expect(shell.workspaceSections().map(item=>item.label)).toEqual(['NextVoiceCenter','NextVoiceResponse','İşlevler','Karekod Tasarımı','Hazır Karekodlar','Ayarlar']);
  voiceRepresentativesPermission.set(true);
  const sharedMenu=['NextVoiceCenter','NextVoiceResponse','İşlevler','Temsilci Atama','Karekod Tasarımı','Hazır Karekodlar','Ayarlar'];
  for(const path of ['/nextvoice','/nextvoicecenter','/nextvoiceresponse','/nextvoicecenter/temsilci-atama',
    '/nextvoicecenter/otomatik-geri-bildirim','/nextvoicecenter/hazir-karekodlar','/nextvoicecenter/ayarlar','/nextvoicecenter/bilesen1']){
    shell.currentPath.set(path);
    expect(shell.workspaceSections().map(item=>item.label)).toEqual(sharedMenu);
    expect(shell.workspaceOverview()?.route).toBe('/nextvoice');
    expect(shell.workspaceMenuModule()).toBe('nextvoice');
  }
  voiceCenterPermission.set(false);
  expect(shell.workspaceSections().map(item=>item.label)).toEqual(['NextVoiceResponse','İşlevler']);
  const project='12345678-1111-4222-8333-1234567890ab';
  admin.set(true);
  for(const path of ['/nextproject','/nextproject/uygulama','/nextproject/kanit-ve-etki','/nextproject/mali-yonetim','/nextproject/fon-destegi']){
    shell.currentPath.set(path+'?project='+project+'&other=private');
    expect(shell.workspaceSections().map(item=>item.label)).toEqual(['Uygulama ve iş planı','Kanıt ve etki','Mali yönetim','Fon desteği']);
    expect(shell.workspaceSections().map(item=>item.queryParams)).toEqual(Array(4).fill({project}));
    expect(shell.workspacePartLinks()).toEqual([]);
    expect(shell.workspaceOverview()?.href).toBe('/nextproject?project='+project);
    expect(shell.workspaceOverviewActive()).toBe(path==='/nextproject');
  }
  shell.currentPath.set('/nextproject/uygulama?project=invalid');
  expect(shell.workspaceSections()[0].queryParams).toBeUndefined();
  projectPermission.set(false);
  expect(shell.workspaceSections()).toEqual([]);
  admin.set(false);
  shell.currentPath.set('/nextagora/discussions/example?private=not-shared');
  expect(shell.humanAiWorkspace().title).toBe('Tartışmalar');
  expect(JSON.stringify(shell.humanAiWorkspace())).not.toContain('not-shared');
  shell.currentPath.set('/nextagora/human-centered-universe/read/?draft=not-shared');
  expect(shell.humanAiWorkspace().title).toBe('Kitap Okuma');
  shell.currentPath.set('/nextagora/human-centered-universe/write');
  expect(shell.humanAiWorkspace().title).toBe('Kitap Yazma');
  lang.set('en');
  expect(shell.humanAiWorkspace().title).toBe('Book Writing');
  expect(shell.sharedPanelMenuInset()).toBeNull();
  menu.set('end');
  expect(shell.sharedPanelMenuInset()).toBe('expanded');
  collapsed.set(true);
  expect(shell.sharedPanelMenuInset()).toBe('collapsed');
  panel.set('left');
  expect(shell.sharedPanelMenuInset()).toBeNull();
  menu.set('start');
  expect(shell.sharedPanelMenuInset()).toBe('collapsed');
  expect(shell.humanAiOpen()).toBe(true);
  panel.set('right');
  shell.toggleTools();
  expect(shell.toolsOpen()).toBe(true);
  // Tools is inline above the workspace, not a left or right drawer.
  expect(shell.panelSideActive('left')).toBe(false);
  expect(shell.panelVisible('tools')).toBe(true);
  expect(shell.humanAiOpen()).toBe(true);
  expect(shell.panelSideActive('right')).toBe(true);
  toolsPanel.set('right');
  expect(shell.panelIndex('humanAi')).toBe(0);
  expect(shell.panelCount('humanAi')).toBe(1);
  shell.compactPanels.set(true);
  expect(shell.panelVisible('tools')).toBe(true);
  expect(shell.panelVisible('humanAi')).toBe(true);
  shell.compactPanels.set(false);
  shell.closeTools();
  expect(shell.humanAiOpen()).toBe(true);
  shell.closeHumanAi();
  expect(shell.humanAiOpen()).toBe(false);
  expect(shell.humanAiActivated()).toBe(true);
  signedIn.set(false);
  expect(shell.canOpenHumanAi()).toBe(false);
  signedIn.set(true);
  for (const value of ['NextAPI', 'NEXTAPI', 'nextapi', '  NEXTAPİ  ', 'Nextapı']) {
   shell.sidebarQuery.set(value);
   expect(shell.normalizedQuery()).toBe('nextapi');
  }
  expect(searchKey('KİMLİK VE YETKİ')).toBe(searchKey('Kimlik ve Yetki'));
  shell.sidebarQuery.set('');

  expect(shell.showCoreSetup()).toBe(false);
  admin.set(true); expect(shell.showCoreSetup()).toBe(true);
  expect(shell.showCoreDesign()).toBe(false);
  active.set(new Set(['nextdesign'])); expect(shell.showCoreDesign()).toBe(true);
  active.set(new Set()); expect(shell.showCoreDesign()).toBe(false);
  signedIn.set(false); expect(shell.showCoreSetup()).toBe(false);
  signedIn.set(true);
  authUrl.set('https://nextid.example.test'); realm.set('institution-test');
  expect(shell.identityAccountUrl()).toBe('https://nextid.example.test/realms/institution-test/account/');

  shell.currentPath.set('/module-contributions/nextai?project=example');expect(shell.activeModule()?.id).toBe('nextai');expect(shell.footerModuleId()).toBe('nextai');
  shell.currentPath.set('/module-results/nextvoice');expect(shell.activeModule()?.id).toBe('nextvoice');expect(shell.footerModuleId()).toBe('nextvoice');expect(shell.activeModule()?.icon).toBe('VC');
  expect(shell.documentationUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport/nextvoice');
  expect(shell.onlineSupportUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport?help=new&module=nextvoice');
  shell.currentPath.set('/nextsupport?help=new&module=nextai');expect(shell.onlineSupportUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport?help=new&module=nextai');
  shell.currentPath.set('/nextsupport/nextai?help=guide');expect(shell.documentationUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport/nextai');
  shell.currentPath.set('/nextsupport/unknown');expect(shell.documentationUrl()).toBe('https://nextlife.harran.edu.tr/nextsupport');
  shell.currentPath.set('/home');expect(shell.footerModuleId()).toBe('nextlife');expect(shell.activeModule()?.icon).toBe('NL');
  expect(shell.showWorkspaceToolsButton()).toBe(true);
  shell.currentPath.set('/home/?view=menu#workspace-tools');expect(shell.showWorkspaceToolsButton()).toBe(true);
  shell.currentPath.set('/home/403');expect(shell.showWorkspaceToolsButton()).toBe(false);
  shell.currentPath.set('/nextagora');expect(shell.showWorkspaceToolsButton()).toBe(false);
  shell.currentPath.set('/nextdesign');expect(shell.activeModule()?.icon).toBe('ND');expect(shell.showWorkspaceToolsButton()).toBe(false);
  shell.currentPath.set('/module-results/unknown');expect(shell.activeModule()).toBeNull();
  for (const id of ['nextcode','nextdeveloper','nextledger']) {
   expect(shell.moduleMenuHref(id,'/'+id)).toBe('/'+id+'/');
   const nativeClick=new MouseEvent('click',{cancelable:true});shell.navigateModuleMenu(nativeClick,id,'/'+id);expect(nativeClick.defaultPrevented).toBe(false);
  }
  expect(navigateByUrl).not.toHaveBeenCalled();
  expect(shell.moduleMenuHref('nextcontribution','/nextcontribution')).toBe('/nextcontribution');
  const contributionClick=new MouseEvent('click',{cancelable:true});
  shell.navigateModuleMenu(contributionClick,'nextcontribution','/nextcontribution');
  expect(contributionClick.defaultPrevented).toBe(true);
  expect(navigateByUrl).toHaveBeenCalledWith('/nextcontribution');

  shell.openMessages();expect(shell.messageDrawerOpen()).toBe(false);
  messagePermission.set(true);
  shell.openNotifications();shell.openMessages();
  expect(shell.activityDrawerOpen()).toBe(true);
  expect(shell.messageDrawerOpen()).toBe(true);
  shell.openNotifications();
  expect(shell.messageDrawerOpen()).toBe(true);
  expect(shell.activityDrawerOpen()).toBe(false);
  shell.openNotifications();
  const go=(url:string)=>routerEvents.next(new NavigationEnd(1,url,url));
  go('/home');expect(shell.fullWorkspace()).toBe(false);
  shell.toggleFullWorkspace();expect(shell.fullWorkspace()).toBe(true);
  go('/nextai');expect(shell.fullWorkspace()).toBe(true);
  shell.onEscapeKey();expect(shell.fullWorkspace()).toBe(false);
  go('/nextdeveloper');expect(shell.fullWorkspace()).toBe(false);
  go('/nextdeveloper/alt-calisma/analiz');expect(shell.fullWorkspace()).toBe(false);
  shell.toggleFullWorkspace();expect(shell.fullWorkspace()).toBe(true);
  go('/nextdeveloper/alt-calisma/test');expect(shell.fullWorkspace()).toBe(true);
  shell.onEscapeKey();expect(shell.fullWorkspace()).toBe(false);
  shell.toggleFullWorkspace();expect(shell.fullWorkspace()).toBe(true);
  go('/home');expect(shell.fullWorkspace()).toBe(false);
  go('/nextdeveloper');expect(shell.fullWorkspace()).toBe(false);

  const angularClick=new MouseEvent('click',{cancelable:true});shell.navigateModuleMenu(angularClick,'nextvoice','/nextvoice');expect(angularClick.defaultPrevented).toBe(true);expect(navigateByUrl).toHaveBeenCalledWith('/nextvoice');
 });
});
