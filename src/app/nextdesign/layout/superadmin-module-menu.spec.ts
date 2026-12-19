import { describe, expect, it } from 'vitest';
import { MODULE_DESIGNS } from '../../pages/module-designs/module-design.registry';
import { superadminModuleMenu } from './superadmin-module-menu';

describe('local superadmin module menu', () => {
  it('lists 66 historical modules plus NextHealthy, preserving known working routes', () => {
    const live = new Map([['nextlife', '/home'], ['nextcode', '/nextcode/'], ['nextrole', '/nextrole']]);
    const groups = superadminModuleMenu(true, () => true, id => live.get(id));
    const items = groups.flatMap(group => group.items);
    expect(groups).toHaveLength(8);
    expect(items).toHaveLength(67);
    expect(new Set(items.map(item => item.name))).toEqual(new Set([...MODULE_DESIGNS.map(item => item.name), 'NextHealthy']));
    for (const item of items) {
      expect(item.preview).toBe(!live.has(item.id));
      expect(item.route).toBe(live.get(item.id) ?? '/' + item.id + '/bilesenler');
    }
  });
  it('keeps a matching uninstalled module discoverable without inventing a running route', () => {
    const groups = superadminModuleMenu(true, id => id.includes('water'), () => undefined);
    expect(groups.flatMap(group => group.items)).toEqual([
      { id: 'nextwater', name: 'NextWater', route: '/nextwater/bilesenler', preview: true },
    ]);
  });
});
