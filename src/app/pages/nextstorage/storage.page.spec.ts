import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '@platform/core/auth/auth.service';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { StoragePageComponent } from './storage.page';

afterEach(() => {
  TestBed.resetTestingModule();
  vi.unstubAllGlobals();
  sessionStorage.removeItem('nextlife.workspace.detail-mode');
});

describe('NextStorage workspace mode', () => {
  it('toggles file details without reloading or removing pending safeguards', async () => {
    const fetcher = vi.fn(async () => Response.json({
      items: [{ objectId: 'file', version: 'v1', name: 'Test.pdf', state: 'quarantined', mediaType: 'application/pdf', size: 2048 }],
    }));
    vi.stubGlobal('fetch', fetcher);
    TestBed.configureTestingModule({
      imports: [StoragePageComponent],
      providers: [
        { provide: I18nService, useValue: { dir: () => 'ltr', legacyLanguage: () => 'tr' } },
        { provide: ActivatedRoute, useValue: { snapshot: { data: {mode: 'nextstorage'} } } },
        { provide: AuthService, useValue: { user: () => ({id: 'demo', realmRoles: ['nextstorage.create']}), getAccessToken: async () => 'test', isAuthenticated: () => true } },
      ],
    });
    const fixture = TestBed.createComponent(StoragePageComponent);
    await fixture.whenStable();
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    await vi.waitFor(() => { fixture.detectChanges(); expect(page.querySelector('.files article')).not.toBeNull(); });
    const upload = page.querySelector('input[type=file]');
    const file = page.querySelector('.files article')!;
    const download = file.querySelector('button')!;
    const badge = file.querySelector('.badge');
    const metadata = file.querySelector('small')!;
    const help = page.querySelector<HTMLElement>('.storage-mode-help')!;
    const workspace = TestBed.inject(WorkspaceDetailService);
    for (const mode of ['simple', 'detailed', 'simple'] as const) {
      workspace.setMode(mode);
      fixture.detectChanges();
      expect(help.hidden).toBe(mode === 'simple');
      expect(metadata.hidden).toBe(mode === 'simple');
      expect(page.querySelector('input[type=file]')).toBe(upload);
      expect(page.querySelector('.files article')).toBe(file);
      expect(file.querySelector('.badge')).toBe(badge);
      expect(download.disabled).toBe(true);
    }
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
