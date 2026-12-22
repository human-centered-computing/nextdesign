import { WORKSPACE_PART_MODULES } from '../workspace-parts/workspace-parts';
import { workspaceUsageGuide } from '../../nextdesign/layout/workspace-usage-guide';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { SupportCatalogEditorComponent } from '@platform/features/nextsupport/support-catalog-editor.component';
import { NextSupportPageComponent } from '@platform/features/nextsupport/nextsupport-page.component';
import { hasModuleLesson } from '../nextteach/module-lessons';
import { USAGE_GUIDES } from './usage-guides';
import { MODULE_PURPOSE_BY_ID, MODULE_PURPOSES } from './module-purposes';

@Component({
  selector: 'nd-support-page', standalone: true,
  imports: [RouterLink, NextSupportPageComponent, SupportCatalogEditorComponent],
  templateUrl: './nextsupport.page.html', styleUrl: './nextsupport.page.scss',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class SupportPageComponent {
  readonly detail = inject(WorkspaceDetailService);
  readonly localTraining = window.location.hostname === 'nextlife.localhost';
  readonly hasModuleLesson = hasModuleLesson;
  readonly catalog = inject(ModuleCatalogService);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  private readonly query = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });
  readonly moduleId = computed(() => this.params().get('moduleId'));
  readonly module = computed(() => {
    const id = this.moduleId() ?? '';
    const purpose = MODULE_PURPOSE_BY_ID.get(id);
    const catalogEntry = this.catalog.findById(id);
    if (purpose) return { ...purpose, maturity: catalogEntry?.maturity };
    if (catalogEntry) return catalogEntry;
    const guide = workspaceUsageGuide(id, 'tr', true);
    return guide ? { id:guide.id, name:guide.name, description:guide.purpose, maturity:undefined } : undefined;
  });
  readonly usageGuide = computed(() => {
    const mod = this.module();
    return mod ? workspaceUsageGuide(mod.id, 'tr', mod.id !== 'nextlife' && (!mod.maturity || mod.maturity === 'planned')) : undefined;
  });
  readonly steps = computed(() => {
    const module = this.module();
    // Do not advertise steps for a concept-only or planned item.
    return module && (module.id === 'nextlife' || (module.maturity && module.maturity !== 'planned'))
      ? USAGE_GUIDES[module.id] ?? [] : [];
  });
  readonly showCatalog = computed(() => this.query().get('catalog') === 'edit');
  readonly catalogModule = computed(() => this.query().get('module') ?? this.moduleId() ?? '');
  readonly showOnline = computed(() => ['help', 'ticket', 'kind', 'notification'].some(key => this.query().has(key)));
  readonly retiredRequest = computed(() => this.query().has('ticket') || this.query().has('notification') || this.query().get('help') === 'tickets');
  search = '';
  readonly stages: Record<string, string> = { 'active-pilot': 'Yerel pilot', prepared: 'Dağıtıma hazırlanmış', workspace: 'Bağlı çalışma alanları', planned: 'Analiz / planlama' };
  filteredModules() {
    const q = this.search.trim().toLocaleLowerCase('tr');
    const catalogById = new Map(this.catalog.modules().map(item => [item.id, item]));
    const guides = MODULE_PURPOSES.map(item => ({ ...item, maturity: catalogById.get(item.id)?.maturity }));
    const other = this.catalog.modules().filter(item => !MODULE_PURPOSE_BY_ID.has(item.id));
    const listed = new Set([...guides, ...other].map(item => item.id));
    const additional = WORKSPACE_PART_MODULES.filter(item => !listed.has(item.id))
      .map(item => ({ id:item.id, name:item.name, description:workspaceUsageGuide(item.id, 'tr', true)?.purpose ?? '', maturity:undefined }));
    return [...guides, ...other, ...additional].filter(m => !q || `${m.id} ${m.name} ${m.description}`.toLocaleLowerCase('tr').includes(q));
  }
}
