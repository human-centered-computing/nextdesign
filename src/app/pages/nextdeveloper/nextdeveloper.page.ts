import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { PageHeaderComponent } from '../../nextdesign/components/page-header.component';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';

interface WorkflowRole {
  order: number;
  role: string;
  workspace: string;
  route: string;
  humanOnly?: boolean;
  highlight?: boolean;
  summary: string;
  deliverable: string;
}

@Component({
  selector: 'nd-nextdeveloper-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <nd-page-header
      [centered]="true"
      [category]="'nav.section.analysis' | t"
      title="NextDeveloper"
      [subtitle]="'dev.subtitle' | t"
      maturity="active-pilot"
    >
      <div actions>
        <a routerLink="/nextdesign" class="nd-btn nd-btn--soft">
          {{ 'dev.stage6Action' | t }}
        </a>
      </div>
    </nd-page-header>

    <div class="pipeline-grid">
      @for (stage of roles; track stage.order) {
        <button
          type="button"
          class="nd-card nd-card--interactive stage-card"
          [class.stage-card--highlight]="stage.highlight"
          [class.stage-card--selected]="selected().order === stage.order"
          (click)="selected.set(stage)"
        >
          <div class="stage-card__top">
            <span class="stage-num">{{ stage.order }}</span>
            @if (stage.humanOnly) {
              <nd-status-badge variant="warning">{{ 'dev.humanOnly' | t }}</nd-status-badge>
            } @else if (stage.highlight) {
              <nd-status-badge variant="primary">{{ 'dev.sharedUi' | t }}</nd-status-badge>
            }
          </div>
          <h3>{{ stage.role }}</h3>
          <span class="nd-mono nd-muted">{{ stage.workspace }}</span>
        </button>
      }
    </div>

    <section class="nd-card stage-detail">
      <div class="stage-detail__head">
        <div>
          <span class="nd-badge nd-badge--primary">{{ 'dev.stage' | t }} {{ selected().order }} / 12</span>
          <h2>{{ selected().role }} — {{ selected().workspace }}</h2>
        </div>
        <a [routerLink]="selected().route" class="nd-btn nd-btn--secondary nd-btn--sm">
          {{ selected().workspace }} →
        </a>
      </div>
      <p>{{ selected().summary }}</p>
      <div class="nd-banner">
        <span class="nd-banner__title">{{ 'dev.canonicalOutput' | t }}:</span>
        <span>{{ selected().deliverable }}</span>
      </div>
    </section>
  `,
  styles: `
    .pipeline-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 12px;
      margin-bottom: 20px;
    }
    .stage-card {
      text-align: start;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .stage-card--highlight {
      border-color: var(--nd-primary);
      background: var(--nd-primary-soft);
    }
    .stage-card--selected {
      box-shadow: var(--nd-focus-ring);
      border-color: var(--nd-primary);
    }
    .stage-card__top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .stage-num {
      width: 28px;
      height: 28px;
      border-radius: 99px;
      display: grid;
      place-items: center;
      font-weight: 800;
      font-size: 12.5px;
      background: var(--nd-bg-subtle);
      color: var(--nd-primary);
    }
    .stage-card h3 {
      font-size: 14.5px;
      font-weight: 700;
    }
    .stage-detail {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .stage-detail__head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    .stage-detail__head h2 {
      margin-top: 6px;
      font-size: 18px;
    }
  `
})
export class NextDeveloperPageComponent {
  readonly roles: WorkflowRole[] = [
    { order: 1, role: 'Orchestrator', workspace: 'NextDeveloper', route: '/nextdeveloper', summary: 'Yetkili projeyi alır, kapsam sınırını kurar, 12 uzman aşamayı izlenebilir biçimde koordine eder.', deliverable: 'Task & Revision Handoff Ledger' },
    { order: 2, role: 'Analyst', workspace: 'NextRoadmap', route: '/nextroadmap', summary: 'NextVoice geri bildirimleri ve operatör raporundan gerçek insan ihtiyacını ve kabul ölçütlerini çıkarır.', deliverable: '<project>/ANALYSIS.md' },
    { order: 3, role: 'HCTA + NextCouncil', workspace: 'NextHCTA / NextCouncil', route: '/nextcouncil', summary: 'İnsan etkisi, kapsayıcılık, haklar ve yazılım-dışı alternatifleri değerlendirip bağımsız Konsey kararına sunar.', deliverable: 'Transformation Report + Council Gate' },
    { order: 4, role: 'Open-Source Specialist', workspace: 'NextOpenSource', route: '/nextopensource', summary: 'Mimari netleşmeden önce açık kaynak bileşenleri, lisans ve güvenlik uyumluluğuyla değerlendirir.', deliverable: 'Reuse vs Native Recommendation' },
    { order: 5, role: 'Architect', workspace: 'NextArchitecture', route: '/nextarchitecture', summary: 'Servis sınırları, veri sahipliği, API/olay sözleşmeleri ve güvenlik kısıtlarını tanımlar.', deliverable: '<project>/ARCHITECTURE.md' },
    { order: 6, role: 'UX/UI Designer', workspace: 'NextDesign', route: '/nextdesign', highlight: true, summary: 'Tüm NextLife ekosistemi için ortak tema tokenları, erişilebilir Angular şablonları, çok dilli/RTL akışlar ve prototipleri üretir.', deliverable: '@hcc/nextdesign-theme + UX-DESIGN.md' },
    { order: 7, role: 'Developer', workspace: 'NextCode / Product Repo', route: '/nextcode', summary: 'Onaylı analiz ve NextDesign revizyonuna göre bağımsız ürün deposunda izole dalda kod ve test üretir.', deliverable: 'Verified PR & Developer Tests' },
    { order: 8, role: 'Independent Test Specialist', workspace: 'NextSecurity / NextLog', route: '/nextsecurity', summary: 'Fonksiyonel, entegrasyon, performans ve WCAG erişilebilirlik testlerini bağımsız yürütür.', deliverable: 'Independent Test Evidence' },
    { order: 9, role: 'Security Specialist', workspace: 'NextSecurity', route: '/nextsecurity', summary: 'Tehdit modeli, kimlik/erişim kontrolü, gizlilik ve tedarik zinciri risklerini değerlendirir.', deliverable: 'Security Clearance Record' },
    { order: 10, role: 'Auditor', workspace: 'NextAudit', route: '/nextaudit', summary: 'Tüm revizyon zincirini, katkı kayıtlarını (NextContribution) ve kanıt bütünlüğünü denetler.', deliverable: 'Independent Audit Conclusion' },
    { order: 11, role: 'DevOps', workspace: 'NextDevOps / NextConfig', route: '/nextdevops', summary: 'Tekrarlanabilir Docker imajları, kurum ayarları ve geri alma (rollback) planlarını hazırlar.', deliverable: 'Release Candidate Artifact' },
    { order: 12, role: 'Human Approver', workspace: 'NextApproval', route: '/nextapproval', humanOnly: true, summary: 'Yalnızca yetkili insan tüm kanıtları ve riskleri inceleyip kesin yayın kararını verir.', deliverable: 'Signed Human Release Authorization' }
  ];

  readonly selected = signal<WorkflowRole>(this.roles[5]); // Highlight Stage 6 (NextDesign)
}

