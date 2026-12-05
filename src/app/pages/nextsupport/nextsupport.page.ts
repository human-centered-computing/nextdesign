import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { NextSupportPageComponent } from '@platform/features/nextsupport/nextsupport-page.component';
import { USAGE_GUIDES } from './usage-guides';

@Component({
  selector: 'nd-support-page', standalone: true,
  imports: [RouterLink, FormsModule, TranslatePipe, NextSupportPageComponent],
  templateUrl: './nextsupport.page.html', styleUrl: './nextsupport.page.scss',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class SupportPageComponent {
  readonly catalog = inject(ModuleCatalogService);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  private readonly query = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });
  readonly moduleId = computed(() => this.params().get('moduleId'));
  readonly module = computed(() => this.moduleId() === 'nextlife'
    ? { id: 'nextlife', name: 'NextLife', description: 'Kurumsal modüllere erişim ve kişisel çalışma alanı', maturity: 'active-pilot' }
    : this.catalog.findById(this.moduleId() ?? ''));
  readonly steps = computed(() => USAGE_GUIDES[this.moduleId() ?? ''] ?? []);
  readonly showOnline = computed(() => ['help', 'ticket', 'kind', 'notification'].some(key => this.query().has(key)));
  readonly retiredRequest = computed(() => this.query().has('ticket') || this.query().has('notification') || this.query().get('help') === 'tickets');
  search = '';
  readonly stages: Record<string, string> = { 'active-pilot': 'Yerel pilot', prepared: 'Dağıtıma hazırlanmış', workspace: 'Bağlı çalışma alanları', planned: 'Analiz / planlama' };
  filteredModules() {
    const q = this.search.trim().toLocaleLowerCase('tr');
    return this.catalog.modules().filter(m => !q || `${m.name} ${m.description}`.toLocaleLowerCase('tr').includes(q));
  }
}
