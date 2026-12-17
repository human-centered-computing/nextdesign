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
  beforeEach(() => {
    lang.set('tr');
    localStorage.removeItem('nd_theme_preferences_v3');
    TestBed.configureTestingModule({imports:[NextDesignPageComponent],providers:[
      provideRouter([]),
      {provide:I18nService,useValue:{language:lang}},
      {provide:AuthService,useValue:{hasPermission:()=>false}},
      {provide:NextAIService,useValue:{}},
    ]});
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
    expect(root.querySelector('#preview-title')?.textContent).toContain('Çalışma Alanım');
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

  it('previews, persists and clears each panel override separately', () => {
    const f=TestBed.createComponent(NextDesignPageComponent);
    f.detectChanges();
    const root=f.nativeElement as HTMLElement;
    const theme=TestBed.inject(ThemeService);
    const set=(id:string,value:string)=>{
      const select=root.querySelector<HTMLSelectElement>('#position-'+id)!;
      select.value=value; select.dispatchEvent(new Event('change')); f.detectChanges();
    };
    set('tools','left');
    expect(theme.panelSide('tools')).toBe('left');
    expect(theme.panelSide('humanAi')).toBe('right');
    const preview=root.querySelector('.placement-preview')!;
    expect(preview.classList.contains('dock-right')).toBe(false);
    set('messages','left');
    set('notifications','right');
    const saved=JSON.parse(localStorage.getItem('nd_theme_preferences_v3')!);
    expect(saved.panelSides).toEqual({tools:'left',messages:'left',notifications:'right'});
    expect(preview.classList.contains('dock-right')).toBe(true);
    set('tools','default');
    expect(theme.panelSide('tools')).toBe('right');
    expect(theme.panelSide('messages')).toBe('left');
    theme.resetDefaults();
    expect(theme.panelSides()).toEqual({});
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
