import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { afterEach, describe, expect, it } from 'vitest';
import { LocalNextTeachModulesPage } from './local-modules.page';
import { hasModuleLesson } from './module-lessons';

afterEach(() => TestBed.resetTestingModule());

describe('NextTeach module learning', () => {
  it('opens the real NextOrg lesson and updates its read-only guidance when a goal is chosen', () => {
    TestBed.configureTestingModule({
      imports: [LocalNextTeachModulesPage],
      providers: [provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ lessonModuleId: 'nextorg' })) } }]
    });
    const fixture = TestBed.createComponent(LocalNextTeachModulesPage);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    expect(hasModuleLesson('nextorg')).toBe(true);
    expect(host.querySelector('h1')?.textContent).toContain('NextOrg');
    expect(host.querySelector('ol')?.textContent).toContain('arama alanına');
    const goal = host.querySelector<HTMLSelectElement>('#nextorg-learning-goal')!;
    goal.value = 'details';
    goal.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(host.querySelector('ol')?.textContent).toContain('Ayrıntı panelinde');
    expect(host.querySelector('a[href="/nextorg"]')).not.toBeNull();
  });
});
