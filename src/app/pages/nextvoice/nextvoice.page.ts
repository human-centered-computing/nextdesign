import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { PageHeaderComponent } from '../../nextdesign/components/page-header.component';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';
import { SlideDrawerComponent } from '../../nextdesign/components/slide-drawer.component';

interface FeedbackRecord {
  id: string;
  subject: string;
  type: 'suggestion' | 'issue' | 'request' | 'appreciation';
  unit: string;
  details: string;
  createdAt: string;
  impacts: {
    info: boolean;
    task: boolean;
    project: boolean;
  };
  linkedProject?: string;
}

@Component({
  selector: 'nd-nextvoice-page',
  standalone: true,
  imports: [FormsModule, TranslatePipe, PageHeaderComponent, StatusBadgeComponent, SlideDrawerComponent],
  template: `
    <nd-page-header
      [centered]="true"
      [category]="'nav.section.participation' | t"
      title="NextVoice"
      [subtitle]="'voice.subtitle' | t"
      maturity="active-pilot"
    >
      <div actions>
        <button type="button" class="nd-btn nd-btn--primary" (click)="newDrawerOpen.set(true)">
          + {{ 'voice.newBtn' | t }}
        </button>
      </div>
    </nd-page-header>

    <div class="voice-toolbar">
      <input
        type="search"
        class="nd-input voice-search"
        [ngModel]="search()"
        (ngModelChange)="search.set($event)"
        [placeholder]="'voice.search' | t"
      />
      <div class="nd-tabs">
        <button type="button" class="nd-tab" [class.nd-tab--active]="typeFilter() === 'all'" (click)="typeFilter.set('all')">
          {{ 'voice.allTypes' | t }}
        </button>
        <button type="button" class="nd-tab" [class.nd-tab--active]="typeFilter() === 'suggestion'" (click)="typeFilter.set('suggestion')">
          {{ 'voice.type.suggestion' | t }}
        </button>
        <button type="button" class="nd-tab" [class.nd-tab--active]="typeFilter() === 'issue'" (click)="typeFilter.set('issue')">
          {{ 'voice.type.issue' | t }}
        </button>
        <button type="button" class="nd-tab" [class.nd-tab--active]="typeFilter() === 'request'" (click)="typeFilter.set('request')">
          {{ 'voice.type.request' | t }}
        </button>
        <button type="button" class="nd-tab" [class.nd-tab--active]="typeFilter() === 'appreciation'" (click)="typeFilter.set('appreciation')">
          {{ 'voice.type.appreciation' | t }}
        </button>
      </div>
    </div>

    <div class="voice-list">
      @for (item of filteredItems(); track item.id) {
        <article class="nd-card nd-card--interactive voice-card" (click)="selectedItem.set(item)">
          <div class="voice-card__top">
            <div class="voice-card__meta">
              <span class="nd-mono nd-muted">{{ item.id }}</span>
              <nd-status-badge [variant]="typeVariant(item.type)">
                {{ 'voice.type.' + item.type | t }}
              </nd-status-badge>
              <span class="nd-muted">· {{ item.unit }}</span>
            </div>
            <span class="nd-muted" style="font-size:12px">{{ item.createdAt }}</span>
          </div>

          <h3>{{ item.subject }}</h3>
          <p class="nd-muted">{{ item.details }}</p>

          <div class="voice-impacts">
            @if (item.impacts.info) {
              <span class="nd-badge nd-badge--info">{{ 'voice.impactInfo' | t }}</span>
            }
            @if (item.impacts.task) {
              <span class="nd-badge nd-badge--warning">{{ 'voice.impactTask' | t }}</span>
            }
            @if (item.impacts.project) {
              <span class="nd-badge nd-badge--primary">
                {{ 'voice.impactProject' | t }}
                @if (item.linkedProject) {
                  ({{ item.linkedProject }})
                }
              </span>
            }
          </div>
        </article>
      }
    </div>

    <!-- New Feedback Slide Drawer -->
    <nd-slide-drawer
      [open]="newDrawerOpen()"
      [title]="'voice.submitTitle' | t"
      subtitle="NextVoice → NextTask / NextProject"
      (closed)="newDrawerOpen.set(false)"
    >
      <form class="voice-form" (ngSubmit)="submitFeedback()">
        <label class="nd-field">
          <span class="nd-label">{{ 'voice.field.subject' | t }}</span>
          <input class="nd-input" name="subject" [(ngModel)]="draftSubject" required />
        </label>

        <label class="nd-field">
          <span class="nd-label">{{ 'voice.field.type' | t }}</span>
          <select class="nd-select" name="type" [(ngModel)]="draftType">
            <option value="suggestion">{{ 'voice.type.suggestion' | t }}</option>
            <option value="issue">{{ 'voice.type.issue' | t }}</option>
            <option value="request">{{ 'voice.type.request' | t }}</option>
            <option value="appreciation">{{ 'voice.type.appreciation' | t }}</option>
          </select>
        </label>

        <label class="nd-field">
          <span class="nd-label">{{ 'voice.field.unit' | t }}</span>
          <select class="nd-select" name="unit" [(ngModel)]="draftUnit">
            <option value="Bilgi İşlem Daire Başkanlığı">Bilgi İşlem Daire Başkanlığı</option>
            <option value="Öğrenci İşleri Daire Başkanlığı">Öğrenci İşleri Daire Başkanlığı</option>
            <option value="Mühendislik Fakültesi">Mühendislik Fakültesi</option>
            <option value="Merkezi Kurum Varsayılanı (Harran)">Merkezi Kurum Varsayılanı (Harran)</option>
          </select>
        </label>

        <label class="nd-field">
          <span class="nd-label">{{ 'voice.field.details' | t }}</span>
          <textarea class="nd-textarea" name="details" [(ngModel)]="draftDetails" required></textarea>
        </label>

        <div class="voice-form__actions">
          <button type="button" class="nd-btn nd-btn--secondary" (click)="newDrawerOpen.set(false)">
            {{ 'voice.cancel' | t }}
          </button>
          <button type="submit" class="nd-btn nd-btn--primary" [disabled]="!draftSubject.trim() || !draftDetails.trim()">
            {{ 'voice.submit' | t }}
          </button>
        </div>
      </form>
    </nd-slide-drawer>

    <!-- Detail Inspection Drawer -->
    <nd-slide-drawer
      [open]="selectedItem() !== null"
      [title]="selectedItem()?.subject || ''"
      [subtitle]="(selectedItem()?.id || '') + ' · ' + (selectedItem()?.unit || '')"
      (closed)="selectedItem.set(null)"
    >
      @if (selectedItem(); as item) {
        <div class="detail-stack">
          <nd-status-badge [variant]="typeVariant(item.type)">
            {{ 'voice.type.' + item.type | t }}
          </nd-status-badge>
          <p>{{ item.details }}</p>
          <div class="nd-card" style="background: var(--nd-bg-subtle)">
            <strong style="display:block;margin-bottom:8px;">{{ 'voice.impactHeading' | t }}</strong>
            <div class="voice-impacts">
              <span class="nd-badge" [class.nd-badge--info]="item.impacts.info">{{ 'voice.impactInfo' | t }}</span>
              <span class="nd-badge" [class.nd-badge--warning]="item.impacts.task">{{ 'voice.impactTask' | t }}</span>
              <span class="nd-badge" [class.nd-badge--primary]="item.impacts.project">{{ 'voice.impactProject' | t }}</span>
            </div>
          </div>
        </div>
      }
    </nd-slide-drawer>
  `,
  styles: `
    .voice-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
    }
    .voice-search {
      flex: 1 1 260px;
      max-width: 380px;
    }
    .voice-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .voice-card {
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .voice-card__top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .voice-card__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .voice-card h3 {
      font-size: 15.5px;
      font-weight: 700;
    }
    .voice-impacts {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 4px;
    }
    .voice-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .voice-form__actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 8px;
    }
    .detail-stack {
      display: flex;
      flex-direction: column;
      gap: 14px;
      align-items: flex-start;
    }
  `
})
export class NextVoicePageComponent {
  readonly search = signal<string>('');
  readonly typeFilter = signal<'all' | FeedbackRecord['type']>('all');
  readonly newDrawerOpen = signal<boolean>(false);
  readonly selectedItem = signal<FeedbackRecord | null>(null);

  draftSubject = '';
  draftType: FeedbackRecord['type'] = 'suggestion';
  draftUnit = 'Bilgi İşlem Daire Başkanlığı';
  draftDetails = '';

  readonly items = signal<FeedbackRecord[]>([
    {
      id: 'NV-2026-0142',
      subject: 'Tüm NextLife modüllerinde tek ortak tema ve klavye erişilebilirliği',
      type: 'suggestion',
      unit: 'Bilgi İşlem Daire Başkanlığı',
      details:
        'NextVoice, NextOrg ve NextDeveloper ekranları arasında gezinirken tek ortak renk/tipografi sistemi, yüksek kontrast modu ve Ctrl+K hızlı geçiş desteği büyük kolaylık sağlar.',
      createdAt: '2026-12-02',
      impacts: { info: true, task: false, project: true },
      linkedProject: 'PRJ-NEXTDESIGN-01'
    },
    {
      id: 'NV-2026-0139',
      subject: 'Arapça uluslararası öğrenci arayüzünde sağdan sola (RTL) hizalama talebi',
      type: 'request',
      unit: 'Öğrenci İşleri Daire Başkanlığı',
      details:
        'Arapça dil seçildiğinde yan menü ve form etiketlerinin mantıksal CSS özellikleri ile otomatik sağdan sola hizalanması gerekiyor.',
      createdAt: '2026-12-01',
      impacts: { info: true, task: true, project: true },
      linkedProject: 'PRJ-I18N-RTL'
    },
    {
      id: 'NV-2026-0131',
      subject: 'NextID tek oturum açma (SSO) ile modüller arası kesintisiz geçiş için teşekkür',
      type: 'appreciation',
      unit: 'Merkezi Kurum Varsayılanı (Harran)',
      details:
        'Aynı alan adı altında NextRole ve NextLog ekranlarına yeniden parola girmeden geçebilmek günlük iş yükünü azalttı.',
      createdAt: '2026-11-30',
      impacts: { info: true, task: false, project: false }
    }
  ]);

  readonly filteredItems = computed(() => {
    const q = this.search().trim().toLowerCase();
    const tf = this.typeFilter();
    return this.items().filter((item) => {
      if (tf !== 'all' && item.type !== tf) return false;
      if (!q) return true;
      return (
        item.subject.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.unit.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  });

  typeVariant(type: FeedbackRecord['type']): 'primary' | 'danger' | 'info' | 'success' {
    switch (type) {
      case 'issue':
        return 'danger';
      case 'request':
        return 'info';
      case 'appreciation':
        return 'success';
      default:
        return 'primary';
    }
  }

  submitFeedback(): void {
    if (!this.draftSubject.trim() || !this.draftDetails.trim()) return;
    const nextNum = 143 + this.items().length;
    const created: FeedbackRecord = {
      id: `NV-2026-0${nextNum}`,
      subject: this.draftSubject.trim(),
      type: this.draftType,
      unit: this.draftUnit,
      details: this.draftDetails.trim(),
      createdAt: '2026-12-02',
      impacts: {
        info: true,
        task: this.draftType === 'issue',
        project: this.draftType === 'suggestion' || this.draftType === 'request'
      }
    };
    this.items.update((list) => [created, ...list]);
    this.draftSubject = '';
    this.draftDetails = '';
    this.newDrawerOpen.set(false);
  }
}

