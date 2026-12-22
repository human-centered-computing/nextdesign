import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { moduleRoutes, nextProjectPaneRoutes } from '@platform/app.routes';
import { routes } from './app.routes';
import { ShellComponent } from './nextdesign/layout/shell.component';

describe('NextProject application sections', () => {
  it('uses view-protected panes and checks legacy aliases before the generic design workspace matcher', () => {
    const children = routes.find(route => route.component === ShellComponent)?.children ?? [];
    const panes = [
      ['nextproject', 'overview'],
      ['nextproject/uygulama', 'work'],
      ['nextproject/kanit-ve-etki', 'sources'],
      ['nextproject/mali-yonetim', 'finance'],
      ['nextproject/fon-destegi', 'funding']
    ];
    for (const [path, projectPane] of panes) {
      const route = children.find(candidate => candidate.path === path);
      expect(route?.data).toMatchObject({ permission: 'nextproject.view', projectPane });
      expect(route?.loadComponent).toBeTypeOf('function');
    }
    expect(moduleRoutes.find(route => route.path === 'nextproject')?.data?.['projectPane']).toBe('overview');
    const matcher = children.findIndex(route => route.matcher);
    for (const index of [1, 2, 3]) {
      const path = 'nextproject/bilesen' + index;
      const indexInShell = children.findIndex(route => route.path === path);
      expect(indexInShell).toBeGreaterThanOrEqual(0);
      if (matcher !== -1) expect(indexInShell).toBeLessThan(matcher);
      const redirect = nextProjectPaneRoutes.find(route => route.path === path)?.redirectTo;
      expect(redirect).toBeTypeOf('function');
      if (typeof redirect !== 'function') throw new Error('Missing alias');
      TestBed.configureTestingModule({ providers: [provideRouter([])] });
      const project = '12345678-1111-4222-8333-1234567890ab';
      const result = TestBed.runInInjectionContext(() => redirect({
        queryParams: { project, other: 'ignored' }, fragment: null
      } as unknown as Parameters<typeof redirect>[0]));
      expect(result.toString()).toBe('/nextproject/uygulama?project=' + project);
      TestBed.resetTestingModule();
    }
  });
});
