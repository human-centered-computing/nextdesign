import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { PageHeaderComponent } from '../../nextdesign/components/page-header.component';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';
import { SlideDrawerComponent } from '../../nextdesign/components/slide-drawer.component';

interface OrgUnit {
  code: string;
  name: string;
  category: 'rectorate' | 'faculty' | 'department' | 'center';
  parent: string;
  active: boolean;
}

@Component({
  selector: 'nd-nextorg-page',
  standalone: true,
  imports: [FormsModule, TranslatePipe, PageHeaderComponent, StatusBadgeComponent, SlideDrawerComponent],
  template: `
    <nd-page-header
      [centered]="true"
      [category]="'nav.section.identity' | t"
      title="NextOrg"
      [subtitle]="'org.subtitle' | t"
      maturity="active-pilot"
    >
      <div actions>
        <button type="button" class="nd-btn nd-btn--primary" (click)="addDrawerOpen.set(true)">
          + {{ 'org.addUnit' | t }}
        </button>
      </div>
    </nd-page-header>

    <div class="org-toolbar">
      <input
        type="search"
        class="nd-input org-search"
        [ngModel]="search()"
        (ngModelChange)="search.set($event)"
        [placeholder]="'org.search' | t"
      />
      <div class="nd-tabs">
        @for (cat of categories; track cat.id) {
          <button
            type="button"
            class="nd-tab"
            [class.nd-tab--active]="categoryFilter() === cat.id"
            (click)="categoryFilter.set(cat.id)"
          >
            {{ cat.labelKey | t }}
          </button>
        }
      </div>
    </div>

    <div class="nd-table-wrap">
      <table class="nd-table">
        <thead>
          <tr>
            <th>{{ 'org.col.code' | t }}</th>
            <th>{{ 'org.col.name' | t }}</th>
            <th>{{ 'org.col.type' | t }}</th>
            <th>{{ 'org.col.status' | t }}</th>
            <th>{{ 'org.col.actions' | t }}</th>
          </tr>
        </thead>
        <tbody>
          @for (u of filteredUnits(); track u.code) {
            <tr>
              <td><span class="nd-mono">{{ u.code }}</span></td>
              <td>
                <strong>{{ u.name }}</strong>
                <div class="nd-muted" style="font-size:12px">{{ u.parent }}</div>
              </td>
              <td><span class="nd-badge">{{ categoryLabelKey(u.category) | t }}</span></td>
              <td>
                <nd-status-badge [variant]="u.active ? 'success' : 'neutral'" [showDot]="true">
                  {{ (u.active ? 'status.active' : 'status.inactive') | t }}
                </nd-status-badge>
              </td>
              <td>
                <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm" (click)="toggleStatus(u.code)">
                  {{ (u.active ? 'org.deactivate' : 'org.activate') | t }}
                </button>
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="5" style="text-align:center; padding: 32px;" class="nd-muted">
                {{ 'org.empty' | t }}
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    <nd-slide-drawer
      [open]="addDrawerOpen()"
      [title]="'org.addUnit' | t"
      [subtitle]="('app.institution' | t) + ' · NextOrg'"
      (closed)="addDrawerOpen.set(false)"
    >
      <form class="org-form" (ngSubmit)="addUnit()">
        <label class="nd-field">
          <span class="nd-label">{{ 'org.col.code' | t }}</span>
          <input class="nd-input" name="code" [(ngModel)]="draftCode" placeholder="HRU-LAB-04" required />
        </label>
        <label class="nd-field">
          <span class="nd-label">{{ 'org.col.name' | t }}</span>
          <input class="nd-input" name="name" [(ngModel)]="draftName" placeholder="Human-Centered Computing Lab" required />
        </label>
        <label class="nd-field">
          <span class="nd-label">{{ 'org.col.type' | t }}</span>
          <select class="nd-select" name="category" [(ngModel)]="draftCategory">
            <option value="rectorate">{{ 'org.cat.rectorate' | t }}</option>
            <option value="faculty">{{ 'org.cat.faculty' | t }}</option>
            <option value="department">{{ 'org.cat.department' | t }}</option>
            <option value="center">{{ 'org.cat.center' | t }}</option>
          </select>
        </label>
        <div class="org-form__actions">
          <button type="button" class="nd-btn nd-btn--secondary" (click)="addDrawerOpen.set(false)">
            {{ 'voice.cancel' | t }}
          </button>
          <button type="submit" class="nd-btn nd-btn--primary" [disabled]="!draftCode.trim() || !draftName.trim()">
            {{ 'org.save' | t }}
          </button>
        </div>
      </form>
    </nd-slide-drawer>
  `,
  styles: `
    .org-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }
    .org-search {
      flex: 1 1 250px;
      max-width: 360px;
    }
    .org-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .org-form__actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 8px;
    }
  `
})
export class NextOrgPageComponent {
  readonly categories = [
    { id: 'all', labelKey: 'org.filter.all' },
    { id: 'rectorate', labelKey: 'org.cat.rectorate' },
    { id: 'faculty', labelKey: 'org.cat.faculty' },
    { id: 'department', labelKey: 'org.cat.department' },
    { id: 'center', labelKey: 'org.cat.center' }
  ] as const;
  readonly search = signal<string>('');
  readonly categoryFilter = signal<string>('all');
  readonly addDrawerOpen = signal<boolean>(false);

  draftCode = '';
  draftName = '';
  draftCategory: OrgUnit['category'] = 'center';

  readonly units = signal<OrgUnit[]>([
    { code: 'HRU-REK-00', name: 'Harran Üniversitesi Rektörlüğü', category: 'rectorate', parent: 'harran.edu.tr', active: true },
    { code: 'HRU-BIDB-01', name: 'Bilgi İşlem Daire Başkanlığı', category: 'department', parent: 'HRU-REK-00', active: true },
    { code: 'HRU-OIDB-02', name: 'Öğrenci İşleri Daire Başkanlığı', category: 'department', parent: 'HRU-REK-00', active: true },
    { code: 'HRU-MUH-10', name: 'Mühendislik Fakültesi', category: 'faculty', parent: 'HRU-REK-00', active: true },
    { code: 'HRU-TIP-11', name: 'Tıp Fakültesi', category: 'faculty', parent: 'HRU-REK-00', active: true },
    { code: 'HRU-HCC-20', name: 'İnsan Merkezli Bilişim Araştırma Merkezi', category: 'center', parent: 'HRU-REK-00', active: true }
  ]);

  readonly filteredUnits = computed(() => {
    const q = this.search().trim().toLowerCase();
    const cat = this.categoryFilter();
    return this.units().filter((u) => {
      if (cat !== 'all' && u.category !== cat) return false;
      if (!q) return true;
      return (
        u.code.toLowerCase().includes(q) ||
        u.name.toLowerCase().includes(q) ||
        u.parent.toLowerCase().includes(q)
      );
    });
  });

  categoryLabelKey(cat: OrgUnit['category']): string {
    return `org.cat.${cat}`;
  }

  toggleStatus(code: string): void {
    this.units.update((list) =>
      list.map((u) => (u.code === code ? { ...u, active: !u.active } : u))
    );
  }

  addUnit(): void {
    if (!this.draftCode.trim() || !this.draftName.trim()) return;
    this.units.update((list) => [
      {
        code: this.draftCode.trim().toUpperCase(),
        name: this.draftName.trim(),
        category: this.draftCategory,
        parent: 'Harran Üniversitesi Rektörlüğü',
        active: true
      },
      ...list
    ]);
    this.draftCode = '';
    this.draftName = '';
    this.addDrawerOpen.set(false);
  }
}

