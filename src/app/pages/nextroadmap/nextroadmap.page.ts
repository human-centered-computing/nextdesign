import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, computed, inject, signal, DestroyRef, ChangeDetectionStrategy } from '@angular/core';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { RoadmapAnalysisReferencesComponent } from './roadmap-analysis-references.component';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';
import { moduleProfile } from './module-profiles';
import { groupRoadmap, roadmapLinks, type RoadmapLanguage, type RoadmapStage } from './roadmap-catalog';

const COPY = {
  tr: { intro: 'Modüllerin mevcut geliştirme aşamaları, GitHub kaynakları ve bağımsız analizleri.', note: 'Aşamalar kurumun modül kataloğundan alınır. Yerel pilot veya dağıtıma hazırlık, canlı yayın ya da doğrulanmış insan faydası anlamına gelmez.', repository: 'GitHub deposu', readme: 'Depo dokümanı', analysis: 'Analiz', fallback: 'İngilizce kaynak — bu dilde analiz yok', review: 'Analiz incelemede (taslak PR)', missing: 'Analiz henüz yayımlanmadı', noRepo: 'Doğrulanmış depo bağlantısı yok', empty: 'Bu aşamada modül yok.', loading: 'Modüller yükleniyor…', unavailable: 'Modül kataloğu yüklenemedi.', retry: 'Tekrar dene', stages: { 'active-pilot': 'Yerel pilot', prepared: 'Dağıtıma hazırlanmış', workspace: 'Bağlı çalışma alanları', planned: 'Analiz / planlama' } },
  en: { intro: 'Current development stages, GitHub sources and independent analyses for modules.', note: 'Stages come from the institutional module catalog. A local pilot or deployment preparation does not mean a live release or verified human benefit.', repository: 'GitHub repository', readme: 'Repository documentation', analysis: 'Analysis', fallback: 'English source — analysis unavailable in this language', review: 'Analysis under review (draft PR)', missing: 'Analysis not yet published', noRepo: 'No verified repository link', empty: 'No modules at this stage.', loading: 'Loading modules…', unavailable: 'Module catalog could not be loaded.', retry: 'Retry', stages: { 'active-pilot': 'Local pilot', prepared: 'Deployment prepared', workspace: 'Linked workspaces', planned: 'Analysis / planning' } },
  de: { intro: 'Aktuelle Entwicklungsphasen, GitHub-Quellen und unabhängige Analysen der Module.', note: 'Die Phasen stammen aus dem institutionellen Modulkatalog. Ein lokaler Pilot oder eine vorbereitete Bereitstellung bedeutet weder eine Produktivfreigabe noch einen nachgewiesenen menschlichen Nutzen.', repository: 'GitHub-Repository', readme: 'Repository-Dokumentation', analysis: 'Analyse', fallback: 'Englische Quelle — keine Analyse in dieser Sprache', review: 'Analyse in Prüfung (PR-Entwurf)', missing: 'Analyse noch nicht veröffentlicht', noRepo: 'Kein verifizierter Repository-Link', empty: 'Keine Module in dieser Phase.', loading: 'Module werden geladen…', unavailable: 'Modulkatalog konnte nicht geladen werden.', retry: 'Erneut versuchen', stages: { 'active-pilot': 'Lokaler Pilot', prepared: 'Bereitstellung vorbereitet', workspace: 'Verbundene Arbeitsbereiche', planned: 'Analyse / Planung' } },
  ar: { intro: 'مراحل تطوير الوحدات الحالية ومصادر GitHub والتحليلات المستقلة.', note: 'المراحل مستمدة من دليل الوحدات المؤسسي. لا تعني التجربة المحلية أو الاستعداد للنشر إصدارًا فعليًا أو فائدة بشرية مثبتة.', repository: 'مستودع GitHub', readme: 'وثائق المستودع', analysis: 'التحليل', fallback: 'مصدر باللغة الإنجليزية — لا يوجد تحليل بهذه اللغة', review: 'التحليل قيد المراجعة (مسودة طلب دمج)', missing: 'لم يُنشر التحليل بعد', noRepo: 'لا يوجد رابط مستودع موثّق', empty: 'لا توجد وحدات في هذه المرحلة.', loading: 'جارٍ تحميل الوحدات…', unavailable: 'تعذّر تحميل دليل الوحدات.', retry: 'إعادة المحاولة', stages: { 'active-pilot': 'تجربة محلية', prepared: 'جاهز للتحضير للنشر', workspace: 'مساحات العمل المرتبطة', planned: 'التحليل / التخطيط' } }
} satisfies Record<RoadmapLanguage, { stages: Record<RoadmapStage, string> } & Record<string, string | Record<RoadmapStage, string>>>;

@Component({
  selector: 'nd-nextroadmap-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe, StatusBadgeComponent, RoadmapAnalysisReferencesComponent],
  templateUrl: './nextroadmap.page.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './nextroadmap.page.scss'
})
export class NextRoadmapPageComponent {
  readonly localAnalysisView=window.location.hostname==='nextlife.localhost';
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  readonly runtime = signal<{ checkedAt: string; components: Array<{id: string; name: string; version: string; target: string; sourceRevision: string}>; notes: string[] } | null>(null);
  readonly runtimeState = signal<'loading' | 'ready' | 'unavailable'>('loading');
  private runtimeRequest = 0;
  constructor() { this.loadRuntime(); }
  loadRuntime(): void {
    const request = ++this.runtimeRequest;
    this.runtimeState.set('loading'); this.runtime.set(null);
    this.http.get<unknown>('/assets/deployment-versions.json', { headers: { 'Cache-Control': 'no-cache' } })
      .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: value => {
          if (request !== this.runtimeRequest) return;
          const data = value as {schemaVersion?: number; checkedAt?: string; components?: unknown; notes?: unknown};
          const rows = data?.components;
          if (data?.schemaVersion !== 1 || typeof data.checkedAt !== 'string' || !Array.isArray(rows) || !rows.length || rows.length > 100 || !rows.every(row => row && ['id','name','version','target','sourceRevision'].every(key => typeof row[key] === 'string' && row[key].length <= 240))) {
            this.runtimeState.set('unavailable'); return;
          }
          this.runtime.set({checkedAt: data.checkedAt, components: rows, notes: Array.isArray(data.notes) ? data.notes.filter((note): note is string => typeof note === 'string' && /^roadmap\.runtime\.[a-zA-Z]+$/.test(note)).slice(0,10) : []});
          this.runtimeState.set('ready');
        },
        error: () => { if (request === this.runtimeRequest) this.runtimeState.set('unavailable'); }
      });
  }
  readonly catalog = inject(ModuleCatalogService);
  readonly i18n = inject(I18nService);
  readonly copy = computed(() => COPY[this.i18n.legacyLanguage()]);
  readonly groups = computed(() => groupRoadmap(this.catalog.modules()).map(group => ({
    ...group,
    modules: group.modules.map(module => ({ ...module, links: roadmapLinks(module.id, this.i18n.legacyLanguage()), profile: moduleProfile(module.id) }))
  })));
}

