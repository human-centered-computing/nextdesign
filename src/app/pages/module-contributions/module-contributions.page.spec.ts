import { describe, expect, it } from 'vitest';
import { readVisibleItems } from './module-contributions.page';

describe('module contribution projections', () => {
  it('rejects the raw registry and responses for another module', () => {
    expect(readVisibleItems([{ id: 'one', title: 'Raw record' }], 'nextai', false).kind).toBe('unavailable');
    expect(readVisibleItems({ moduleId: 'nextcode', items: [] }, 'nextai', false).kind).toBe('unavailable');
  });
  it('renders only disclosure fields and deduplicates records', () => {
    const response = { moduleId: 'nextai', items: [{ id: 'one', title: 'Example', contributors: ['Private name'] }, { id: 'one', title: 'Duplicate' }, { id: 'two', title: 'Named', displayContributor: 'Approved name' }] };
    expect(readVisibleItems(response, 'nextai', false).items).toEqual([
      { id: 'one', title: 'Example', contributor: undefined, reportId: undefined, institution: undefined },
      { id: 'two', title: 'Named', contributor: 'Approved name', reportId: undefined, institution: undefined }
    ]);
  });
  it('does not accept arbitrary report links', () => {
    expect(readVisibleItems({ moduleId: 'nextai', items: [{ id: 'one', title: 'Bad', reportId: 'https://example.com/' }, { id: 'two', title: 'Good', reportId: 'report-2' }] }, 'nextai', true).items.map(item => item.reportId)).toEqual(['report-2']);
  });
});

it('rejects contributions from a different project and retains only approved organization labels', () => {
  const record = { moduleId: 'nextproject', projectId: 'one', items: [{id:'work', title:'Field research', displayInstitution:'Partner institution'}] };
  expect(readVisibleItems(record, 'nextproject', false, 'two').kind).toBe('unavailable');
  expect(readVisibleItems(record, 'nextproject', false, 'one').items[0].institution).toBe('Partner institution');
});
