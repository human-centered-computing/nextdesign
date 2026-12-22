import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { describe, expect, it, vi } from 'vitest';
import { NextNotifyPageComponent } from './nextnotify-page.component';
import { NextNotifyService, Notice } from './nextnotify.service';

describe('NextNotify workspace density', () => {
  it('retains selected critical notice, actions, active filters and unsaved preferences', async () => {
    const sample: Notice = {
      id: 'fixture', source: 'nextsupport', priority: 'critical', target: 'fixture', title: 'Critical fixture',
      preview: 'Fixture preview', category: 'status', created_at: '2026-12-22T02:00:00Z',
      read_at: null, dismissed_at: null, href: '/nextsupport',
    };
    const inbox = vi.fn(async () => ({ items: [sample], total: 1 }));
    const save = vi.fn();
    TestBed.configureTestingModule({ imports: [NextNotifyPageComponent], providers: [{
      provide: NextNotifyService, useValue: {
        inbox, save, revision: signal(0), unread: signal(1), centerUrl: () => 'https://nextlife.invalid/nextnotify',
        link: () => 'https://nextlife.invalid/nextsupport', preferences: async () => ({ language: 'en', inApp: true, modules: {}, categories: {} }),
      }
    }]});
    const fixture = TestBed.createComponent(NextNotifyPageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    host.querySelector<HTMLButtonElement>('.notice')!.click();
    fixture.detectChanges();
    const selected = host.querySelector('aside')!;
    const source = host.querySelector<HTMLInputElement>('input[name="source"]')!;
    expect(getComputedStyle(source.parentElement!).display).toBe('none');
    expect(selected.querySelector('a.primary')).not.toBeNull();
    host.classList.add('nd-workspace-detailed');
    fixture.detectChanges();
    expect(getComputedStyle(source.parentElement!).display).toBe('grid');
    source.value = 'nextsupport';
    source.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    host.classList.remove('nd-workspace-detailed');
    fixture.detectChanges();
    expect(getComputedStyle(source.parentElement!).display).not.toBe('none');
    expect(host.querySelector('aside')).toBe(selected);
    expect(fixture.componentInstance.selected()?.priority).toBe('critical');
    await fixture.componentInstance.loadPreferences();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    const language = host.querySelector<HTMLSelectElement>('form.preferences select')!;
    language.value = 'tr';
    language.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    host.classList.add('nd-workspace-detailed');
    fixture.detectChanges();
    expect(language.value).toBe('tr');
    expect(fixture.componentInstance.prefs()?.language).toBe('tr');
    expect(save).not.toHaveBeenCalled();
    expect(inbox).toHaveBeenCalledOnce();
  });
});
