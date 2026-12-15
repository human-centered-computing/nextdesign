import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LandingPageComponent } from './landing-page.component';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { groupVerifiedInstitutions, VerifiedInstitution } from '../../../features/landing/verified-institutions';

describe('LandingPageComponent', () => {
  const auth = { initialize: vi.fn(), login: vi.fn() };

  beforeEach(async () => {
    localStorage.clear();
    vi.resetAllMocks();
    auth.initialize.mockResolvedValue(false);
    auth.login.mockResolvedValue(undefined);
    await TestBed.configureTestingModule({
      imports: [LandingPageComponent],
      providers: [provideRouter([]), { provide: AuthService, useValue: auth }]
    }).compileComponents();
  });

  it('explains the framework status without requiring authentication', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    TestBed.inject(I18nService).setLanguage('en');
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('h1')?.textContent).toContain('Human-centered transformation');
    for (const section of ['participate', 'agora-scene', 'developer', 'platform', 'workspaces', 'institutions']) {
      expect(page.querySelector('#' + section)).not.toBeNull();
    }
    expect(page.querySelectorAll('.module-grid a')).toHaveLength(43);
    expect(page.querySelector('#module-search')).not.toBeNull();
    expect(page.querySelector('#agora-scene a')?.getAttribute('href')).toBe('/nextagora');
    expect(page.querySelector('#developer a')?.getAttribute('href')).toBe('/nextdeveloper');
    const setupLink = page.querySelector<HTMLAnchorElement>('#landing-navigation a[href="https://human-centered-computing.github.io/NextSetup/"]');
    expect(setupLink?.textContent).toBe('NextSetup');
    expect(setupLink?.target).toBe('_blank');
    expect(setupLink?.relList.contains('noopener')).toBe(true);
    const theme = page.querySelector<HTMLButtonElement>('.landing-theme-toggle')!;
    const initial = theme.getAttribute('aria-pressed');
    expect(['true', 'false']).toContain(initial);
    theme.click();
    fixture.detectChanges();
    expect(theme.getAttribute('aria-pressed')).toBe(initial === 'true' ? 'false' : 'true');
    const ids = Array.from(page.querySelectorAll('[id]'), (element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(auth.initialize).not.toHaveBeenCalled();
  });

  it('shows an honest empty institution list rather than displaying setup profiles as adopters', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    TestBed.inject(I18nService).setLanguage('tr');
    fixture.detectChanges();
    const section: HTMLElement = fixture.nativeElement.querySelector('#institutions');
    expect(section.querySelector('h2')?.textContent).toContain('NextLife kullanan kurumlar');
    expect(section.textContent).toContain('Henüz listelenecek doğrulanmış bir kurum kurulumu yok.');
    expect(section.querySelectorAll('article')).toHaveLength(0);
    TestBed.inject(I18nService).setLanguage('en');
    fixture.detectChanges();
    expect(section.textContent).toContain('There are no verified institutional deployments to list yet.');
  });

  it('groups future reviewed entries under localized country headings', () => {
    const fixture = (countryCode: string, name: string): VerifiedInstitution => ({
      countryCode, name, publicEvidenceUrl: 'https://example.invalid/verification', verifiedOn: '2026-12-12'
    });
    const groups = groupVerifiedInstitutions([
      fixture('TR', 'Örnek Üniversite'), fixture('DE', 'Campus B'), fixture('DE', 'Campus A')
    ], 'tr-TR');
    expect(groups.map(group => group.country)).toEqual(['Almanya', 'Türkiye']);
    expect(groups[0].institutions.map(institution => institution.name)).toEqual(['Campus A', 'Campus B']);
  });

  it('filters and searches the module catalog without altering the underlying modules', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    component.selectCategory('identity');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.module-grid a')).toHaveLength(6);

    const search: HTMLInputElement = fixture.nativeElement.querySelector('#module-search');
    search.value = 'NextID';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.module-grid a')).toHaveLength(1);
    expect(fixture.nativeElement.querySelector('.module-grid a')?.textContent).toContain('NextID');

    search.value = '';
    search.dispatchEvent(new Event('input'));
    component.selectCategory('all');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.module-grid a')).toHaveLength(43);
  });

  it('updates content and direction without changing module destinations', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    const i18n = TestBed.inject(I18nService);
    i18n.setLanguage('tr');
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const initialHeading = page.querySelector('h1')?.textContent;
    expect(initialHeading).toBeTruthy();
    expect(page.querySelector('.module-grid a')?.getAttribute('href')).toBe('/nextai');

    i18n.setLanguage('en');
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toContain('Human-centered transformation');
    expect(page.querySelector('h1')?.textContent).not.toBe(initialHeading);
    expect(page.querySelector('.module-grid a')?.getAttribute('href')).toBe('/nextai');

    i18n.setLanguage('ar');
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toMatch(/[\u0600-\u06ff]/);
    expect(document.documentElement.dir).toBe('rtl');
    i18n.setLanguage('tr');
  });

  it('starts NextID login with the existing application return path', async () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    fixture.componentInstance.mobileMenuOpen = true;
    await fixture.componentInstance.login();
    expect(auth.login).toHaveBeenCalledWith('/home');
    expect(fixture.componentInstance.mobileMenuOpen).toBe(false);
  });

  it('routes an authenticated visitor directly to the application', async () => {
    auth.initialize.mockResolvedValue(true);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(LandingPageComponent);
    await fixture.componentInstance.login();
    expect(navigate).toHaveBeenCalledWith(['/home']);
    expect(auth.login).not.toHaveBeenCalled();
  });
});
