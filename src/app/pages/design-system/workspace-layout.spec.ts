import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { WorkspacePanelLauncher } from '../../nextdesign/services/workspace-panel-launcher.service';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextDesignPageComponent } from '@platform/features/nextdesign/nextdesign-page.component';
import { NextAIService } from '@platform/features/nextai/nextai.service';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService } from '@platform/core/i18n/i18n.service';
import { ThemeService } from '../../nextdesign/services/theme.service';

describe('NextDesign Home layout editor', () => {
  const lang = signal<'tr' | 'ar'>('tr');
  const signedIn = signal(false);
  const allowed = signal<readonly string[]>([]);
  beforeEach(() => {
    lang.set('tr');
    signedIn.set(false);
    allowed.set([]);
    localStorage.removeItem('nd_theme_preferences_v3');
    sessionStorage.removeItem('nextlife.workspace.detail-mode');
    TestBed.configureTestingModule({imports:[NextDesignPageComponent],providers:[
      provideRouter([]),
      {provide:I18nService,useValue:{language:lang}},
      {provide:AuthService,useValue:{isAuthenticated:signedIn,hasPermission:(permission:string)=>allowed().includes(permission)}},
      {provide:NextAIService,useValue:{}},
    ]});
  });

  it('reveals panel details on demand without losing the selected layout or request', () => {
    const f = TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    const root = f.nativeElement as HTMLElement;
    f.componentInstance.setRequest('tek sütun');
    f.componentInstance.chooseLayout('reading');
    expect(root.querySelector('.panel-placement-settings')?.classList.contains('design-detail-hidden')).toBe(true);
    TestBed.inject(WorkspaceDetailService).setMode('detailed');
    f.detectChanges();
    expect(root.querySelector('.panel-placement-settings')?.classList.contains('design-detail-hidden')).toBe(false);
    expect(f.componentInstance.layout()).toBe('reading');
    expect(f.componentInstance.requestValue()).toBe('tek sütun');
  });

  it('commits a direct selection and previews the Home sections in task order', () => {
    const f=TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    const root=f.nativeElement as HTMLElement;
    root.querySelector<HTMLInputElement>('[data-layout="reading"] input')!.click();
    f.detectChanges();
    const specimen=root.querySelector('.home-preview')!;
    expect(specimen.getAttribute('data-home-layout')).toBe('reading');
    expect(TestBed.inject(ThemeService).workspaceLayout()).toBe('reading');
    expect(document.documentElement.getAttribute('data-nd-workspace-layout')).toBe('reading');
    expect(JSON.parse(localStorage.getItem('nd_theme_preferences_v3')!).workspaceLayout).toBe('reading');
    expect([...specimen.querySelectorAll('.mock-section strong,.mock-directory > strong')].map(el=>el.textContent?.trim()))
      .toEqual(['İşlem bekleyenler','Takip ettiklerin','Sabitlenen Hızlı Erişim','Modül Dizini']);
    const openHome = root.querySelector<HTMLButtonElement>('.apply-row button')!;
    expect(root.querySelector('.specimen-tag')?.textContent).toContain('Çalışma Alanım');
    expect(openHome.disabled).toBe(false);
    expect(openHome.textContent?.trim()).toBe('Çalışma Alanım’ı aç');
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    openHome.click();
    expect(navigate).toHaveBeenCalledWith('/home');
  });

  it('moves the actual workspace menu immediately and persists the choice without applying the pending theme', () => {
    const fixture = TestBed.createComponent(NextDesignPageComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const theme = TestBed.inject(ThemeService);
    fixture.componentInstance.tryMode('dark');
    root.querySelector<HTMLInputElement>('input[name="sidebar-position"][value="right"]')!.click();
    fixture.detectChanges();
    expect(root.querySelector('.home-preview')!.classList.contains('panel-right')).toBe(true);
    expect(theme.sidebarPosition()).toBe('end');
    expect(theme.mode()).toBe('light');
    expect(document.documentElement.getAttribute('data-nd-sidebar-pos')).toBe('end');
    expect(JSON.parse(localStorage.getItem('nd_theme_preferences_v3')!).sidebarPosition).toBe('end');
    root.querySelector<HTMLInputElement>('input[name="sidebar-position"][value="left"]')!.click();
    fixture.detectChanges();
    expect(theme.sidebarPosition()).toBe('start');
    lang.set('ar');
    fixture.detectChanges();
    expect(fixture.componentInstance.side()).toBe('right');
    root.querySelector<HTMLInputElement>('input[name="sidebar-position"][value="left"]')!.click();
    fixture.detectChanges();
    expect(theme.sidebarPosition()).toBe('end');
    expect(fixture.componentInstance.side()).toBe('left');
  });

  it('restores the layout panel without changing the chosen palette or clearing the request', () => {
    const theme = TestBed.inject(ThemeService);
    theme.setPanelSide('messages', 'left');
    const f = TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    theme.setPanelSide('messages', 'right');
    theme.setPanelSide('notifications', 'left');
    f.componentInstance.chooseLayout('reading');
    theme.setBrand('cobalt');
    f.componentInstance.setRequest('tek sütun');
    f.componentInstance.resetLayoutPanel();
    expect(theme.panelSides()).toEqual({messages:'left'});
    expect(theme.workspaceLayout()).toBe('horizon');
    expect(theme.brand()).toBe('cobalt');
    expect(f.componentInstance.requestValue()).toBe('tek sütun');
  });

  it('saves the shared panel side independently of the navigation menu', () => {
    const fixture = TestBed.createComponent(NextDesignPageComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const theme = TestBed.inject(ThemeService);
    expect(theme.sharedPanelSide()).toBe('right');
    root.querySelector<HTMLInputElement>('input[name="shared-panel-side"][value="left"]')!.click();
    fixture.detectChanges();
    expect(theme.sharedPanelSide()).toBe('left');
    expect(theme.sidebarPosition()).toBe('start');
    const saved = JSON.parse(localStorage.getItem('nd_theme_preferences_v3')!);
    expect([saved.sidebarPosition, saved.sharedPanelSide]).toEqual(['start','left']);
    root.querySelector<HTMLInputElement>('input[name="sidebar-position"][value="right"]')!.click();
    fixture.detectChanges();
    expect(theme.sharedPanelSide()).toBe('left');
    theme.resetDefaults();
    expect(theme.sharedPanelSide()).toBe('right');
  });

  it('keeps Tools at the top and saves each side panel choice independently', () => {
    TestBed.inject(WorkspaceDetailService).setMode('detailed');
    const f=TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    const root=f.nativeElement as HTMLElement;
    const theme=TestBed.inject(ThemeService);
    const set=(id:string,value:string)=>{
      root.querySelector<HTMLInputElement>('input[name="position-'+id+'"][value="'+value+'"]')!.click();
      f.detectChanges();
    };
    expect(root.querySelector('#position-tools')).toBeTruthy();
    expect(root.querySelector('input[name="position-tools"]')).toBeNull();
    expect(root.querySelector('.mock-tools-top')).toBeTruthy();
    set('humanAi','left');
    expect(theme.panelSide('humanAi')).toBe('left');
    const preview=root.querySelector('.placement-preview')!;
    expect(preview.classList.contains('dock-right')).toBe(false);
    set('messages','left');
    set('notifications','right');
    const saved=JSON.parse(localStorage.getItem('nd_theme_preferences_v3')!);
    expect(saved.panelSides).toEqual({humanAi:'left',messages:'left',notifications:'right'});
    expect(preview.classList.contains('dock-right')).toBe(true);
    set('humanAi','default');
    expect(theme.panelSide('humanAi')).toBe('right');
    expect(theme.panelSide('messages')).toBe('left');
    theme.resetDefaults();
    expect(theme.panelSides()).toEqual({});
  });

  it('previews each of the three panels without writing preferences and opens only an authorized live panel', () => {
    TestBed.inject(WorkspaceDetailService).setMode('detailed');
    const fixture=TestBed.createComponent(NextDesignPageComponent);
    const root=fixture.nativeElement as HTMLElement;
    const seen:string[]=[];
    const sub=TestBed.inject(WorkspacePanelLauncher).opened.subscribe(item=>seen.push(item.panel));
    fixture.detectChanges();
    const preferences=TestBed.inject(ThemeService).panelSides();
    const choose=(id:string)=>{
      root.querySelector<HTMLButtonElement>('[data-panel-card="'+id+'"]')!.click();
      fixture.detectChanges();
      expect(root.querySelector('[data-mock-panel="'+id+'"]')).toBeTruthy();
    };
    choose('humanAi');
    expect(root.querySelector<HTMLButtonElement>('.panel-open-live')!.disabled).toBe(true);
    signedIn.set(true);
    allowed.set(['nextai.view']);
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.panel-open-live')!.click();
    choose('notifications');
    root.querySelector<HTMLButtonElement>('.panel-open-live')!.click();
    choose('messages');
    expect(root.querySelector<HTMLButtonElement>('.panel-open-live')!.disabled).toBe(true);
    allowed.set(['nextmessage.view']);
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.panel-open-live')!.click();
    expect(seen).toEqual(['humanAi','notifications','messages']);
    expect(TestBed.inject(ThemeService).panelSides()).toEqual(preferences);
    sub.unsubscribe();
  });

  it('keeps the selector above the preview and switches all four panels without changing their settings', () => {
    TestBed.inject(WorkspaceDetailService).setMode('detailed');
    const f=TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    const root=f.nativeElement as HTMLElement;
    const theme=TestBed.inject(ThemeService);
    const selector=root.querySelector<HTMLSelectElement>('#preview-panel-choice')!;
    const preview=root.querySelector('#workspace-panel-preview')!;
    expect(selector.compareDocumentPosition(preview)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const before=theme.panelSides();
    for(const [panel,side] of [['humanAi','right'],['notifications','right'],['messages','right'],['tools','top']]){
      selector.value=panel;
      selector.dispatchEvent(new Event('change'));
      f.detectChanges();
      expect(preview.getAttribute('data-preview-panel')).toBe(panel);
      expect(preview.getAttribute('data-preview-side')).toBe(side);
    }
    expect(theme.panelSides()).toEqual(before);
  });

  it('shows the panel even when clicking an already-selected position, and previews the shared side', () => {
    TestBed.inject(WorkspaceDetailService).setMode('detailed');
    const f=TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    const root=f.nativeElement as HTMLElement;
    const preview=root.querySelector('#workspace-panel-preview')!;
    root.querySelector<HTMLInputElement>('input[name="position-messages"][value="default"]')!.click();
    f.detectChanges();
    expect(preview.getAttribute('data-preview-panel')).toBe('messages');
    const shared=(side:string)=>{root.querySelector<HTMLInputElement>('input[name="shared-panel-side"][value="'+side+'"]')!.click();f.detectChanges();};
    shared('left');
    expect(preview.getAttribute('data-preview-side')).toBe('left');
    shared('right');
    expect(preview.getAttribute('data-preview-side')).toBe('right');
    root.querySelector<HTMLInputElement>('input[name="position-messages"][value="left"]')!.click();
    f.detectChanges();
    expect(preview.getAttribute('data-preview-side')).toBe('left');
  });

  it('keeps an AI proposal and appearance change separate from direct layout selection', () => {
    const f=TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    const page=f.componentInstance;
    const theme=TestBed.inject(ThemeService);
    page.chooseLayout('atelier');
    page.tryMode('dark');
    expect(theme.workspaceLayout()).toBe('atelier');
    expect(theme.mode()).toBe('light');
    page.previewReply('{"version":1,"layout":"control"}');
    expect(page.layout()).toBe('control');
    expect(theme.workspaceLayout()).toBe('atelier');
    page.apply();
    expect(theme.workspaceLayout()).toBe('control');
  });
  it('previews typed preferences locally, and writes them only when Apply is pressed', () => {
    const f=TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    const root=f.nativeElement as HTMLElement;
    const input=root.querySelector<HTMLTextAreaElement>('#design-request')!;
    input.value='tek sütun, sağda menü, loş görünüm';
    input.dispatchEvent(new Event('input'));
    f.detectChanges();
    const button=root.querySelector<HTMLButtonElement>('.assistant-workflow > .assistant-actions button')!;
    button.click();
    f.detectChanges();
    const theme=TestBed.inject(ThemeService);
    expect(theme.workspaceLayout()).toBe('horizon');
    expect(root.querySelector('.home-preview')!.getAttribute('data-home-layout')).toBe('reading');
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockImplementation(async path => {
      expect(path).toBe('/home');
      const saved = JSON.parse(localStorage.getItem('nd_theme_preferences_v3')!);
      expect([saved.workspaceLayout, saved.sidebarPosition, saved.mode]).toEqual(['reading','end','twilight']);
      return true;
    });
    root.querySelectorAll<HTMLButtonElement>('.assistant-workflow > .assistant-actions button')[1].click();
    expect(navigate).toHaveBeenCalledWith('/home');
    f.detectChanges();
    expect(theme.workspaceLayout()).toBe('reading');
    expect(theme.sidebarPosition()).toBe('end');
    expect(theme.mode()).toBe('twilight');
  });
});
