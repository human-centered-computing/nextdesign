import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';
import { groupRoadmap, roadmapLinks, type RoadmapLanguage, type RoadmapStage } from './roadmap-catalog';

const COPY = {
  tr: { intro: 'Modüllerin mevcut geliştirme aşamaları, GitHub kaynakları ve bağımsız analizleri.', note: 'Aşamalar kurumun modül kataloğundan alınır. Yerel pilot veya dağıtıma hazırlık, canlı yayın ya da doğrulanmış insan faydası anlamına gelmez.', repository: 'GitHub deposu', readme: 'Depo dokümanı', analysis: 'Analiz', fallback: 'İngilizce kaynak — bu dilde analiz yok', review: 'Analiz incelemede (taslak PR)', missing: 'Analiz henüz yayımlanmadı', noRepo: 'Doğrulanmış depo bağlantısı yok', empty: 'Bu aşamada modül yok.', loading: 'Modüller yükleniyor…', unavailable: 'Modül kataloğu yüklenemedi.', retry: 'Tekrar dene', search: 'Modül ara', category: 'Üst etiket grubu', allCategories: 'Tüm gruplar', noResults: 'Bu filtrelerle eşleşen modül yok.', stages: { 'active-pilot': 'Yerel pilot', prepared: 'Dağıtıma hazırlanmış', workspace: 'Bağlı çalışma alanları', planned: 'Analiz / planlama' } },
  en: { intro: 'Current development stages, GitHub sources and independent analyses for modules.', note: 'Stages come from the institutional module catalog. A local pilot or deployment preparation does not mean a live release or verified human benefit.', repository: 'GitHub repository', readme: 'Repository documentation', analysis: 'Analysis', fallback: 'English source — analysis unavailable in this language', search: 'Search modules', category: 'Top label group', allCategories: 'All groups', noResults: 'No modules match these filters.', review: 'Analysis under review (draft PR)', missing: 'Analysis not yet published', noRepo: 'No verified repository link', empty: 'No modules at this stage.', loading: 'Loading modules…', unavailable: 'Module catalog could not be loaded.', retry: 'Retry', stages: { 'active-pilot': 'Local pilot', prepared: 'Deployment prepared', workspace: 'Linked workspaces', planned: 'Analysis / planning' } },
  de: { intro: 'Aktuelle Entwicklungsphasen, GitHub-Quellen und unabhängige Analysen der Module.', note: 'Die Phasen stammen aus dem institutionellen Modulkatalog. Ein lokaler Pilot oder eine vorbereitete Bereitstellung bedeutet weder eine Produktivfreigabe noch einen nachgewiesenen menschlichen Nutzen.', repository: 'GitHub-Repository', readme: 'Repository-Dokumentation', analysis: 'Analyse', fallback: 'Englische Quelle — keine Analyse in dieser Sprache', search: 'Module suchen', category: 'Oberste Etikettengruppe', allCategories: 'Alle Gruppen', noResults: 'Keine Module entsprechen diesen Filtern.', review: 'Analyse in Prüfung (PR-Entwurf)', missing: 'Analyse noch nicht veröffentlicht', noRepo: 'Kein verifizierter Repository-Link', empty: 'Keine Module in dieser Phase.', loading: 'Module werden geladen…', unavailable: 'Modulkatalog konnte nicht geladen werden.', retry: 'Erneut versuchen', stages: { 'active-pilot': 'Lokaler Pilot', prepared: 'Bereitstellung vorbereitet', workspace: 'Verbundene Arbeitsbereiche', planned: 'Analyse / Planung' } },
  ar: { intro: 'مراحل تطوير الوحدات الحالية ومصادر GitHub والتحليلات المستقلة.', note: 'المراحل مستمدة من دليل الوحدات المؤسسي. لا تعني التجربة المحلية أو الاستعداد للنشر إصدارًا فعليًا أو فائدة بشرية مثبتة.', repository: 'مستودع GitHub', readme: 'وثائق المستودع', analysis: 'التحليل', fallback: 'مصدر باللغة الإنجليزية — لا يوجد تحليل بهذه اللغة', search: 'ابحث عن الوحدات', category: 'مجموعة التصنيف العليا', allCategories: 'كل المجموعات', noResults: 'لا توجد وحدات تطابق عوامل التصفية.', review: 'التحليل قيد المراجعة (مسودة طلب دمج)', missing: 'لم يُنشر التحليل بعد', noRepo: 'لا يوجد رابط مستودع موثّق', empty: 'لا توجد وحدات في هذه المرحلة.', loading: 'جارٍ تحميل الوحدات…', unavailable: 'تعذّر تحميل دليل الوحدات.', retry: 'إعادة المحاولة', stages: { 'active-pilot': 'تجربة محلية', prepared: 'جاهز للتحضير للنشر', workspace: 'مساحات العمل المرتبطة', planned: 'التحليل / التخطيط' } }
} satisfies Record<RoadmapLanguage, { stages: Record<RoadmapStage, string> } & Record<string, string | Record<RoadmapStage, string>>>;

@Component({
  selector: 'nd-nextroadmap-page',
  standalone: true,
  imports: [FormsModule, TranslatePipe, StatusBadgeComponent],
  templateUrl: './nextroadmap.page.html',
  styleUrl: './nextroadmap.page.scss'
})
export class NextRoadmapPageComponent {
  readonly catalog = inject(ModuleCatalogService);
  readonly i18n = inject(I18nService);
  readonly copy = computed(() => COPY[this.i18n.lang()]);
  readonly query = signal('');
  readonly category = signal('all');
  readonly categories = computed(() => [...new Set(this.catalog.modules().map(module => module.sectionLabel))].sort());
  readonly groups = computed(() => groupRoadmap(this.catalog.modules().filter(module => {
    const q = this.query().trim().toLocaleLowerCase();
    return (this.category() === 'all' || module.sectionLabel === this.category()) &&
      (!q || `${module.name} ${module.id} ${module.description} ${module.sectionLabel}`.toLocaleLowerCase().includes(q));
  })).map(group => ({
    ...group,
    modules: group.modules.map(module => ({ ...module, links: roadmapLinks(module.id, this.i18n.lang()) }))
  })));
  readonly resultCount = computed(() => this.groups().reduce((total, group) => total + group.modules.length, 0));
}
