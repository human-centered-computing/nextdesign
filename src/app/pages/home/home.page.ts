import { ThemeService } from '../../nextdesign/services/theme.service';
import { MESSAGE_PREVIEW, messagePreview } from '../../nextdesign/services/message-preview';
import { toSignal } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, resource, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SearchPicker, type SearchPage } from '../../nextdesign/components/search-picker.component';
import { ModuleCatalogService, type NextLifeModuleItem } from '../../nextdesign/services/module-catalog.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';
import { AuthService } from '@platform/core/auth/auth.service';
import { NextIdActionsComponent } from '@platform/features/nextid/nextid-actions.component';
import { NextNotifyService } from '@platform/features/nextnotify/nextnotify.service';
import { NextVoiceService, type FeedbackSummary } from '@platform/features/nextvoice/nextvoice.service';
import { I18nService as PlatformI18nService } from '@platform/core/i18n/i18n.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { moduleDesignCopy } from '../../nextdesign/layout/module-design-copy';
import { searchKey } from '../../nextdesign/services/search-normalization';

import { HOME_WORKSPACE_COPY, WORKSPACE_FOLLOW_COPY, WORKSPACE_HEALTH_OFFLINE, WORKSPACE_HEALTH_UNKNOWN, WORKSPACE_OPERATION_COPY, WORKSPACE_TODAY_COPY, WORKSPACE_DAILY_LINES, WORKSPACE_CONSOLE_COPY, WORKSPACE_LIVE_LINES, WORKSPACE_ENTRY_COPY } from './workspace.copy';

type CatalogFilter = 'active' | 'planned' | 'all';
type SearchScope = 'operations' | 'following' | 'pinned' | 'directory';
type HomeWorkspaceTab = 'modules' | 'health' | 'services';
type WorkspaceHeroModule=Pick<NextLifeModuleItem,'id'|'name'|'route'|'description'>;
type WorkspaceModuleEdit={account:string;ids:string[]|null};
const WORKSPACE_HERO_MODULES_KEY='nextlife.workspace.hero-modules.v1:';
const WORKSPACE_HERO_COPY={
  tr:{heading:'Kişisel çalışma alanım',liveIntro:'Seçtiğin modüllerin durumu ve bekleyen işlerin burada güncellenir.',
    edit:'Çalışma alanını özelleştir',title:'Bu ekrandaki modüller',intro:'Yalnız burada izlediğin modüller değişir. Modül erişimlerin aynı kalır.',
    tasks:'Bekleyen işler',inbox:'Bildirimleri aç',signatures:'İmza bekleyen',none:'Bekleyen iş yok.',checking:'Kontrol ediliyor…',unknown:'Durum alınamadı',
    refreshed:'Son güncelleme',refresh:'Yenile',recent:'En yeni bekleyen işler',up:'Yukarı taşı',down:'Aşağı taşı',status:'Servis durumunu aç',
    add:'Modül ara',placeholder:'Modül adı ara veya listeden seç',options:'Modül listesini aç veya kapat',results:'Uygun modüller',empty:'Eklenecek modül bulunamadı.',
    remove:'Kaldır',reset:'Varsayılana dön',save:'Kaydet',cancel:'Vazgeç',noSelection:'Bu alanda seçili modül yok.',saved:'Çalışma alanın güncellendi.',
    error:'Tercih bu tarayıcıya kaydedilemedi.',open:'Modülü aç'},
  en:{heading:'My workspace',liveIntro:'Your selected modules and pending work update here.',
    edit:'Customize workspace',title:'Modules on this screen',intro:'Only modules tracked here change. Your module permissions stay the same.',
    tasks:'Pending work',inbox:'Open notifications',signatures:'Awaiting signature',none:'No pending work.',checking:'Checking…',unknown:'Status unavailable',
    refreshed:'Last updated',refresh:'Refresh',recent:'Latest pending work',up:'Move up',down:'Move down',status:'Open service status',
    add:'Find a module',placeholder:'Search by module name or choose from the list',options:'Toggle the module list',results:'Available modules',empty:'No modules to add.',
    remove:'Remove',reset:'Restore defaults',save:'Save',cancel:'Cancel',noSelection:'No modules selected for this area.',saved:'Your workspace was updated.',
    error:'The preference could not be saved in this browser.',open:'Open module'},
} as const;

const WORKSPACE_ENTRY_POINTS = [
  { name: 'NextVoice', route: '/nextvoice', copyIndex: 2 },
  { name: 'NextSupport', route: '/nextsupport', copyIndex: 3 },
  { name: 'NextProject', route: '/nextproject', copyIndex: 4 },
] as const;


@Component({
  selector: 'nd-home-page',
  standalone: true,
  imports: [RouterLink, FormsModule, TranslatePipe, NgTemplateOutlet, NextIdActionsComponent, SearchPicker],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="workspace-home" [attr.data-home-layout]="design.workspaceLayout()">
    <section class="nd-card home-hero workspace-arrival" [class.workspace-arrival--live]="!!workspaceAccount()" [attr.data-entry-tone]="dailyStatus().tone" aria-labelledby="workspace-entry-title">
      <div class="home-hero__body">
        @if (workspaceAccount()) {
          <div class="workspace-live-heading">
            <div><h1 id="workspace-entry-title">{{ heroModuleCopy().heading }}</h1><p>{{ heroModuleCopy().liveIntro }}</p></div>
            <div class="workspace-live-refresh">
              @if(liveCheckedAt()){<small>{{ heroModuleCopy().refreshed }}: {{ liveCheckedAt() }}</small>}
              <button type="button" class="nd-btn nd-btn--soft nd-btn--sm" (click)="refreshLiveWorkspace()">{{ heroModuleCopy().refresh }}</button>
            </div>
          </div>
          <div class="workspace-live-grid">
            @if(canReadOperations()){
              <article class="workspace-live-tile workspace-live-task-tile">
                <header>
                  <h2>{{ heroModuleCopy().tasks }}</h2>
                  @if(operations.hasValue()){<strong class="workspace-live-count">{{operations.value().total}}</strong>}
                </header>
                @if(operations.hasValue()){
                  @if(recentWorkspaceActions().length){
                    <ul class="workspace-live-task-list" [attr.aria-label]="heroModuleCopy().recent">
                      @for(action of recentWorkspaceActions();track action.id){
                        <li><strong>{{ action.title }}</strong>@if(action.source){<small>{{ action.source }}</small>}</li>
                      }
                    </ul>
                  } @else if(!operations.value().total){<p>{{heroModuleCopy().none}}</p>}
                } @else {
                  <p>{{operations.isLoading() ? heroModuleCopy().checking : heroModuleCopy().unknown}}</p>
                }
                <a routerLink="/nextnotify" [queryParams]="operationFilters">{{heroModuleCopy().inbox}}</a>
              </article>
            }
            @for(entry of workspaceEntryPoints();track entry.route){
              <article class="workspace-live-tile">
                <h2><bdi>{{entry.name}}</bdi></h2>
                @if(entry.route==='/nextapproval' && canReadLiveSignatures()){
                  @if(liveSignatures.hasValue()){
                    <strong class="workspace-live-count">{{liveSignatures.value()}}</strong>
                    <p>{{heroModuleCopy().signatures}}</p>
                  } @else {<p>{{liveSignatures.isLoading() ? heroModuleCopy().checking : heroModuleCopy().unknown}}</p>}
                } @else {
                  <p class="workspace-live-state" [attr.data-state]="heroStatus(entry.route).state">{{heroStatus(entry.route).label}}</p>
                  @if(heroStatus(entry.route).state==='unknown'){<p>{{entry.description}}</p>}
                }
                @if(entryUnavailable(entry.route)){
                  <a routerLink="/nextlife" fragment="workspace-tools" (click)="openHealth()">{{heroModuleCopy().status}}</a>
                } @else {<a [routerLink]="entry.route">{{heroModuleCopy().open}}</a>}
              </article>
            } @empty {<p class="workspace-entry-intro">{{heroModuleCopy().noSelection}}</p>}
          </div>
        } @else if (workspaceEntryPoints().length) {
          <h1 class="home-hero__title" id="workspace-entry-title">{{ entryCopy()[0] }}</h1>
          <p class="workspace-entry-intro">{{ entryCopy()[1] }}</p>
          <nav class="workspace-entry-grid" [attr.aria-label]="entryCopy()[0]">
            @for (entry of workspaceEntryPoints(); track entry.route) {
              @if (entryUnavailable(entry.route)) {
                <a class="workspace-entry-link workspace-entry-link--recovery" routerLink="/home" fragment="workspace-tools"
                  (click)="activeTab.set('health')">
                  <strong><bdi>{{ entry.name }}</bdi></strong>
                  <span>{{ i18n.lang() === 'tr' ? 'Şu anda kullanılamıyor · Servis durumunu gör' : 'Currently unavailable · Check service status' }}</span>
                </a>
              } @else {
                <a class="workspace-entry-link" [routerLink]="entry.route">
                  <strong><bdi>{{ entry.name }}</bdi></strong>
                  <span>{{ entry.description }}</span>
                </a>
              }
            } @empty { <p class="workspace-entry-intro">{{ heroModuleCopy().noSelection }}</p> }
          </nav>
        } @else {
          <h1 class="home-hero__title" id="workspace-entry-title">{{ workspaceCopy()[0] }}</h1>
        }
        @if (workspaceAccount()) {
          <div class="workspace-hero-customize">
            <button type="button" class="nd-btn nd-btn--soft" [attr.aria-expanded]="!!currentModuleEdit()"
              aria-controls="workspace-hero-module-editor" (click)="toggleModuleEditor()">{{ heroModuleCopy().edit }}</button>
            @if (currentModuleEdit()) {
              <section class="workspace-hero-module-editor" id="workspace-hero-module-editor" aria-labelledby="workspace-hero-module-heading">
                <h2 id="workspace-hero-module-heading">{{ heroModuleCopy().title }}</h2>
                <p>{{ heroModuleCopy().intro }}</p>
                <ul class="workspace-hero-selected" [attr.aria-label]="heroModuleCopy().title">
                  @for (entry of stagedModules(); track entry.id; let first=$first; let last=$last) {
                    <li><bdi>{{ entry.name }}</bdi>
                      <div class="workspace-hero-order">
                        <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm" [disabled]="first"
                          [attr.aria-label]="entry.name + ': ' + heroModuleCopy().up" [title]="heroModuleCopy().up"
                          (click)="moveHeroModule(entry.id,-1)">↑</button>
                        <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm" [disabled]="last"
                          [attr.aria-label]="entry.name + ': ' + heroModuleCopy().down" [title]="heroModuleCopy().down"
                          (click)="moveHeroModule(entry.id,1)">↓</button>
                        <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm"
                          [attr.aria-label]="heroModuleCopy().remove + ' ' + entry.name" (click)="removeHeroModule(entry.id)">{{ heroModuleCopy().remove }}</button>
                      </div>
                    </li>
                  }
                </ul>
                <nd-search-picker fieldId="workspace-hero-module-search" [label]="heroModuleCopy().add" [placeholder]="heroModuleCopy().placeholder"
                  [toggleLabel]="heroModuleCopy().options" [resultsLabel]="heroModuleCopy().results" [emptyMessage]="heroModuleCopy().empty"
                  [itemKey]="heroModuleKey" [itemLabel]="heroModuleLabel" [load]="searchHeroModules" [initialOpen]="true" [clearOnSelect]="true"
                  (selected)="addHeroModule($event)"/>
                <div class="workspace-hero-editor-actions">
                  <button type="button" class="nd-btn nd-btn--primary" (click)="saveHeroModules()">{{ heroModuleCopy().save }}</button>
                  <button type="button" class="nd-btn nd-btn--soft" (click)="resetHeroModules()">{{ heroModuleCopy().reset }}</button>
                  <button type="button" class="nd-btn nd-btn--ghost" (click)="closeModuleEditor()">{{ heroModuleCopy().cancel }}</button>
                </div>
                @if (heroModuleError()) { <p role="alert">{{ heroModuleCopy().error }}</p> }
              </section>
            }
            @if (heroModuleSaved()) { <p role="status">{{ heroModuleCopy().saved }}</p> }
          </div>
        }
        @if(!workspaceAccount()){
        <p class="workspace-day-line workspace-entry-status" aria-live="polite" aria-atomic="true"
          [attr.data-tone]="dailyStatus().tone">{{ dailyStatus().text }}
          @if (sampleMessageMode()) {
            <span class="nd-unwired-module" [attr.aria-label]="sampleMessageCopy()[2]" [title]="sampleMessageCopy()[2]">NextMessage</span>
          }
        </p>
        <div class="home-hero__actions">
          <a class="nd-btn nd-btn--primary" href="/home#workspace-tools" (click)="activeTab.set('modules')">
            {{ workspaceCopy()[2] }}
          </a>
          @if (authorizedRoutes().has('/nextnotify')) {
            <a routerLink="/nextnotify" class="nd-btn nd-btn--soft">{{ workspaceCopy()[3] }}</a>
          }
          @if (localIdentityLinks && auth.authenticated()) {
            <nl-nextid-actions [showManagement]="false" />
            <a routerLink="/nextteach/nextlifecoin" class="nd-btn nd-btn--soft">
              {{ i18n.lang() === 'tr' ? 'Kişisel öğrenme · Cüzdan' : 'Personal learning · Wallet' }}
            </a>
          }
          @if (catalog.pinnedModules().length) {
            <a href="/home#workspace-pins" class="nd-btn nd-btn--soft">{{ 'home.pinnedTitle' | t }}</a>
          }
        </div>
        }
      </div>
    </section>

    <div class="workspace-console">
    <section class="workspace-side workspace-personal nd-home-layout-work" [attr.aria-label]="consoleCopy()[5]">
    <!-- Personal work, in task order -->
    @if (!auth.authenticated()) {
      <section class="nd-card auth-gate-card" role="status">
        <div>
          <h2>{{ 'auth.signedOutTitle' | t }}</h2>
          <p class="nd-muted" style="margin-top:6px">{{ 'auth.signedOutBody' | t }}</p>
        </div>
        <a routerLink="/nextid" class="nd-btn nd-btn--primary">
          {{ 'auth.signIn' | t }} →
        </a>
      </section>
    } @else {
      @if (canReadOperations()) {
        <section class="home-section workspace-section workspace-operations" aria-labelledby="workspace-operations-title">
          <div class="section-head section-head--between">
            <h2 id="workspace-operations-title"><span class="section-index" aria-hidden="true">01</span>{{ operationCopy()[0] }}</h2>
            @if (operations.hasValue() && operations.value().total > 0) {
              <ng-container *ngTemplateOutlet="workspaceSearch; context:{scope:'operations', label:operationCopy()[0]}" />
              <a class="nd-btn nd-btn--soft nd-btn--sm" routerLink="/nextnotify" [queryParams]="operationFilters">{{ operationCopy()[5] }}</a>
            }
          </div>
          @if (operations.error()) {
            <div class="workspace-op-empty" role="status">{{ operationCopy()[3] }}
              <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm" (click)="operations.reload()">{{ operationCopy()[4] }}</button>
            </div>
          } @else if (operations.isLoading() || !operations.hasValue()) {
            <p class="workspace-op-empty" role="status">{{ operationCopy()[2] }}</p>
          } @else if (operations.value().total === 0) {
            <p class="workspace-op-empty" role="status">{{ operationCopy()[1] }}</p>
          } @else {
            <ul class="workspace-op-list">
              @for (notice of filteredOperations(); track notice.id) {
                <li><span class="workspace-op-dot" aria-hidden="true"></span><strong>{{ notice.title }}</strong><small>{{ notice.source }}</small></li>
              } @empty { <li>{{ workspaceCopy()[9] }}</li> }
            </ul>
          }
        </section>
      }
    }

    <section class="home-section workspace-section workspace-following" id="workspace-following" aria-labelledby="workspace-following-title">
      <header class="section-head section-head--between">
        <h2 id="workspace-following-title"><span class="section-index" aria-hidden="true">02</span>{{ followCopy()[0] }}</h2>
        @if (canReadFollowing()) {
          <ng-container *ngTemplateOutlet="workspaceSearch; context:{scope:'following', label:followCopy()[0]}" />
          <a class="nd-btn nd-btn--soft nd-btn--sm" routerLink="/nextvoice" [queryParams]="{view:'mine'}">{{ followCopy()[1] }}</a>
        }
      </header>
      @if (!canReadFollowing()) {
        <p class="workspace-op-empty">{{ followCopy()[2] }}</p>
      } @else if (following.error()) {
        <div class="workspace-op-empty" role="status">{{ followCopy()[3] }}
          <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm" (click)="following.reload()">{{ operationCopy()[4] }}</button>
        </div>
      } @else if (following.isLoading() || !following.hasValue()) {
        <p class="workspace-op-empty" role="status">{{ followCopy()[4] }}</p>
      } @else if (!following.value().length) {
        <p class="workspace-op-empty" role="status">{{ followCopy()[5] }}</p>
      } @else {
        <ul class="workspace-op-list follow-list">
          @for (record of filteredFollowing(); track record.id) {
            <li><a routerLink="/nextvoice" [queryParams]="{view:'mine', feedback:record.id}">
              <span><strong>{{ record.title }}</strong><small>{{ record.trackingNumber }}</small></span>
              <span class="nd-badge nd-badge--info">{{ followStatus(record) }}</span>
            </a></li>
          } @empty { <li>{{ workspaceCopy()[9] }}</li> }
        </ul>
      }
    </section>

    <!-- Pinned Quick Access (Clean 3-Column Strip) -->
    <section class="home-section workspace-section workspace-pinned nd-home-layout-pins" id="workspace-pins">
      <div class="section-head">
        <h2><span class="section-index" aria-hidden="true">03</span>{{ 'home.pinnedTitle' | t }}</h2>
        <span class="nd-badge nd-badge--primary">{{ catalog.pinnedModules().length }}</span>
        @if (catalog.pinnedModules().length) {
          <ng-container *ngTemplateOutlet="workspaceSearch; context:{scope:'pinned', label:('home.pinnedTitle' | t)}" />
        }
      </div>

      @if (catalog.pinnedModules().length === 0) {
        <div class="nd-card nd-muted">{{ 'home.pinnedEmpty' | t }}</div>
      } @else {
        <div class="pinned-grid">
          @for (mod of filteredPinned(); track mod.id) {
            <article class="nd-card nd-card--interactive mod-card workspace-module-card">
              <div class="card-row workspace-tile-head">
                <div class="mod-identity">
                  <span class="module-avatar module-avatar--pinned" aria-hidden="true">{{ mod.icon }}</span>
                  <div class="mod-meta">
                    <h3>{{ mod.name }}</h3>

                  </div>
                </div>
                <button
                  type="button"
                  class="pin-btn pin-btn--active"
                  (click)="catalog.togglePin(mod.id)"
                  [attr.aria-label]="('home.unpin' | t) + ' ' + mod.name"
                >
                  ★
                </button>
              </div>
              <span class="module-category">{{ category(mod) }}</span>
              <p class="mod-desc">{{ mod.descKey | t }}</p>
              <a [routerLink]="mod.route" class="nd-btn nd-btn--soft workspace-card-cta workspace-module-link" [attr.aria-label]="('home.openModule' | t) + ' ' + mod.name">
                <span>{{ 'home.openModule' | t }}</span><span aria-hidden="true">→</span>
              </a>
            </article>
          } @empty { <p class="nd-muted">{{ workspaceCopy()[9] }}</p> }
        </div>
      }
    </section>

    </section>
    <!-- Structured Workspace Panel: Modules · Service Health · Institutional Services -->
    <section class="nd-card workspace-panel workspace-section" id="workspace-tools">
      <header class="workspace-tools-title">
        <h2>{{ 'home.tab.modules' | t }}</h2>
        <ng-container *ngTemplateOutlet="workspaceSearch; context:{scope:'directory', label:consoleCopy()[0]}" />
      </header>
      <div class="workspace-head">
        <div class="nd-tabs" role="tablist" [attr.aria-label]="consoleCopy()[0]" (keydown)="moveWorkspaceTab($event)">
          <button
            type="button"
            class="nd-tab"
            role="tab" id="workspace-tab-modules" aria-controls="workspace-directory-results"
            [attr.tabindex]="activeTab() === 'modules' ? 0 : -1"
            [attr.aria-selected]="activeTab() === 'modules'"
            [class.nd-tab--active]="activeTab() === 'modules'"
            (click)="activeTab.set('modules')"
          >
            {{ 'home.tab.modules' | t }}
            <span class="tab-count">{{ directorySearching() ? filteredModules().length : catalog.modules().length }}</span>
          </button>
          <button
            type="button"
            class="nd-tab"
            role="tab" id="workspace-tab-health" aria-controls="workspace-directory-results"
            [attr.tabindex]="activeTab() === 'health' ? 0 : -1"
            [attr.aria-selected]="activeTab() === 'health'"
            [class.nd-tab--active]="activeTab() === 'health'"
            (click)="openHealth()"
          >
            {{ 'home.tab.health' | t }}
            <span class="tab-count">{{ directorySearching() ? filteredHealth().length : authorizedOnlineCount() + '/' + catalog.authorizedHealthModules().length }}</span>
          </button>
          <button
            type="button"
            class="nd-tab"
            role="tab" id="workspace-tab-services" aria-controls="workspace-directory-results"
            [attr.tabindex]="activeTab() === 'services' ? 0 : -1"
            [attr.aria-selected]="activeTab() === 'services'"
            [class.nd-tab--active]="activeTab() === 'services'"
            (click)="activeTab.set('services')"
          >
            {{ 'home.tab.services' | t }}
            <span class="tab-count">{{ directorySearching() ? filteredServices().length : catalog.serviceLinks().length }}</span>
          </button>
        </div>

        @if (activeTab() === 'modules' && !directorySearching()) {
          <div class="filter-pills" role="group" [attr.aria-label]="consoleCopy()[0]">
            <button
              type="button"
              class="filter-pill"
              [class.filter-pill--active]="filterMode() === 'active'"
              (click)="filterMode.set('active')"
            >
              {{ 'home.filter.active' | t }} ({{ catalog.activeCount() }})
            </button>
            <button
              type="button"
              class="filter-pill"
              [class.filter-pill--active]="filterMode() === 'planned'"
              (click)="filterMode.set('planned')"
            >
              {{ 'home.filter.planned' | t }} ({{ catalog.plannedCount() }})
            </button>
            <button
              type="button"
              class="filter-pill"
              [class.filter-pill--active]="filterMode() === 'all'"
              (click)="filterMode.set('all')"
            >
              {{ 'home.filter.all' | t }} ({{ catalog.modules().length }})
            </button>
          </div>
        } @else if (activeTab() === 'health') {
          <div class="health-controls">
            <label class="poll-toggle">
              <input
                type="checkbox"
                [ngModel]="healthAuto()"
                (ngModelChange)="healthAuto.set($event)"
              />
              <span>{{ 'home.autoPoll' | t }}</span>
            </label>
            <button
              type="button"
              class="nd-btn nd-btn--secondary nd-btn--sm"
              (click)="refreshHealth()"
            >
              ↻ {{ 'home.registryRefresh' | t }}
            </button>
            <span class="nd-mono nd-muted" style="font-size:11.5px">{{ checkedAt() }}</span>
          </div>
        }
      </div>

      <div id="workspace-directory-results" role="tabpanel" [attr.aria-labelledby]="'workspace-tab-' + activeTab()">
      @if (activeTab() === 'modules') {
        <div class="card-grid nd-home-layout-cards">
          @for (mod of filteredModules(); track mod.id) {
            <article class="nd-card nd-card--interactive mod-card catalog-choice">
              <div class="card-row workspace-tile-head">
                <div class="mod-identity">
                  <span
                    class="module-avatar" aria-hidden="true"
                    [class.module-avatar--pinned]="catalog.isPinned(mod.id)"
                    [class.module-avatar--muted]="mod.maturity === 'planned' && !catalog.isPinned(mod.id)"
                  >
                    {{ mod.icon }}
                  </span>
                  <div class="mod-meta">
                    <h3>{{ mod.name }}</h3>

                  </div>
                </div>
                <span class="pin-btn catalog-star" [class.pin-btn--active]="catalog.isPinned(mod.id)" aria-hidden="true">
                  {{ catalog.isPinned(mod.id) ? '★' : '☆' }}
                </span>
              </div>
              @if (authorizedRoutes().has(mod.route)) {
                <button type="button" class="catalog-choice-hit" (click)="catalog.togglePin(mod.id)"
                  [attr.aria-pressed]="catalog.isPinned(mod.id)"
                  [attr.aria-label]="('home.pin' | t) + ' ' + mod.name"></button>
              }
              <span class="module-category">{{ category(mod) }}</span>
              <p class="mod-desc">{{ mod.descKey | t }}</p>
              @if (authorizedRoutes().has(mod.route)) {
                <a [routerLink]="mod.route" class="nd-btn nd-btn--soft workspace-card-cta catalog-open" [attr.aria-label]="('home.openModule' | t) + ' ' + mod.name">
                  <span>{{ 'home.openModule' | t }}</span><span aria-hidden="true">→</span>
                </a>
              }
            </article>
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[9] }}</p>
          }
        </div>
      } @else if (activeTab() === 'health') {
        <p class="nd-muted panel-note">{{ workspaceCopy()[8] }}</p>
        @if (portalApi.healthSnapshot()?.docker) { <p class="nd-muted panel-note">Docker · {{ i18n.lang() === 'tr' ? 'Yerel konteyner durumu' : 'Local container status' }}</p> }
        <div class="health-grid nd-home-layout-cards">
          @for (mod of filteredHealth(); track mod.id) {
            @let status = healthStatus(mod);
            <ng-template #healthContents>
              <span class="health-tile__name">
                <span class="health-dot" aria-hidden="true"></span>
                <strong>{{ mod.name }}</strong>
              </span>
              @if (status === 'online') {
                <small class="nd-badge nd-badge--success health-online-label">{{ portalApi.healthSnapshot()?.docker ? (i18n.lang() === 'tr' ? 'Çalışıyor' : 'Running') : ('home.online' | t) }}</small>
              } @else {
                @if (status === 'offline') {
                  <small class="nd-badge nd-badge--danger health-offline-label">{{ portalApi.healthSnapshot()?.docker ? (i18n.lang() === 'tr' ? 'Durduruldu' : 'Stopped') : offlineHealth() }}</small>
                } @else if (status === 'not-installed') {
                  <small class="nd-badge">{{ i18n.lang() === 'tr' ? 'Kurulu değil' : 'Not installed' }}</small>
                } @else {
                  <span class="workspace-visually-hidden">{{ unknownHealth() }}</span>
                }
              }
            </ng-template>
            @if (status === 'online' && authorizedRoutes().has(mod.route)) {
              <a class="health-tile health-tile--link" [routerLink]="mod.route">
                <ng-container *ngTemplateOutlet="healthContents" />
              </a>
            } @else {
              <article class="health-tile" [class.health-tile--offline]="status === 'offline'" [class.health-tile--unknown]="status === 'unknown' || status === 'not-installed'">
                <ng-container *ngTemplateOutlet="healthContents" />
              </article>
            }
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[9] }}</p>
          }
        </div>
      } @else {
        <p class="nd-muted panel-note">{{ 'home.serviceLinksDesc' | t }}</p>
        <div class="card-grid nd-home-layout-cards">
          @for (svc of filteredServices(); track svc.id) {
            <a
              [href]="svc.url"
              target="_blank"
              rel="noopener noreferrer"
              class="nd-card nd-card--interactive service-card"
            >
              <div class="service-card__body">
                <span class="nd-badge">{{ svc.category }}</span>
                <h3>{{ svc.label }}</h3>
                <span class="nd-mono nd-muted service-url">{{ svc.url }}</span>
              </div>
              <span class="nd-btn nd-btn--soft nd-btn--sm">{{ 'home.openExternal' | t }}</span>
            </a>
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[9] }}</p>
          }
        </div>
      }
      </div>
    </section>
    </div>
    <ng-template #workspaceSearch let-scope="scope" let-label="label">
      <div class="workspace-search-row">
        <label class="workspace-search">
          <span aria-hidden="true">⌕</span>
          <input type="search" [attr.aria-label]="todayCopy()[5] + ': ' + label" [placeholder]="todayCopy()[5]"
            [value]="searchFor(scope)" (input)="setSearch(scope, $any($event.target).value)">
        </label>
      </div>
    </ng-template>
    </div>
  `,
  styleUrl: './workspace.page.scss'
})
export class HomePageComponent {
  readonly design = inject(ThemeService);
  readonly catalog = inject(ModuleCatalogService);
  readonly i18n = inject(I18nService);
  readonly auth = inject(AuthSessionService);
  readonly localIdentityLinks = window.location.hostname === 'nextlife.localhost';
  readonly portalApi = inject(NextLifePortalApiService);
  private readonly router=inject(Router);
  private readonly identity = inject(AuthService);
  private readonly notify = inject(NextNotifyService);
  readonly workspaceCopy = computed(() => HOME_WORKSPACE_COPY[this.i18n.lang()]);
  readonly consoleCopy = computed(() => WORKSPACE_CONSOLE_COPY[this.i18n.lang()]);
  readonly operationCopy = computed(() => WORKSPACE_OPERATION_COPY[this.i18n.lang()]);
  readonly authorizedRoutes = computed(() => new Set(this.catalog.navModules().map(module => module.route)));
  readonly entryCopy = computed(() => WORKSPACE_ENTRY_COPY[this.i18n.lang()]);
  readonly heroModuleCopy=computed(()=>WORKSPACE_HERO_COPY[this.i18n.lang()==='tr'?'tr':'en']);
  readonly workspaceAccount=computed(()=>this.localIdentityLinks&&this.auth.authenticated()?this.identity.user()?.id??null:null);
  private readonly moduleEdit=signal<WorkspaceModuleEdit|null>(null);
  private readonly modulePreferenceRevision=signal(0);
  readonly heroModuleError=signal(false);
  readonly heroModuleSaved=signal(false);
  readonly currentModuleEdit=computed(()=>{
    const edit=this.moduleEdit();
    return edit?.account===this.workspaceAccount()?edit:null;
  });
  private readonly heroModules=computed(()=>{
    const visible=new Map<string,WorkspaceHeroModule>();
    if(!this.workspaceAccount())return [];
    for(const module of this.catalog.navModules()){
      if(module.id&&module.name&&module.route!=='/home'&&module.route!=='/nextlife')visible.set(module.id,module);
    }
    // Some local applications already have guarded root routes but are not in live navigation discovery.
    const definitions=new Map(this.catalog.modules().map(module=>[module.id,module]));
    const roots=this.router.config.find(route=>route.path===''&&route.canActivateChild?.length)?.children??[];
    for(const route of roots){
      const id=route.path,permission=route.data?.['permission'],title=route.data?.['title']??route.title;
      if(!id||!/^next[a-z0-9]+$/.test(id)||id==='nextlife'||visible.has(id)||route.redirectTo||
        (!route.component&&!route.loadComponent)||route.canActivate?.length||route.canMatch?.length||
        typeof permission!=='string'||!this.auth.hasPermission(permission))continue;
      const module=definitions.get(id);
      if(module?.name||typeof title==='string')visible.set(id,{id,name:module?.name??title,route:'/'+id,description:module?.description??''});
    }
    return [...visible.values()];
  });
  private readonly defaultHeroIds=computed(()=>this.heroModules()
    .filter(mod=>WORKSPACE_ENTRY_POINTS.some(entry=>entry.route===mod.route)).sort((a,b)=>
      WORKSPACE_ENTRY_POINTS.findIndex(entry=>entry.route===a.route)-WORKSPACE_ENTRY_POINTS.findIndex(entry=>entry.route===b.route)).map(mod=>mod.id));
  private readonly savedHeroIds=computed(()=>{
    this.modulePreferenceRevision();
    const account=this.workspaceAccount();
    if(!account)return null;
    try{
      const raw=localStorage.getItem(WORKSPACE_HERO_MODULES_KEY+account);
      if(raw===null)return null;
      const ids:unknown=JSON.parse(raw);
      return Array.isArray(ids)&&ids.every(id=>typeof id==='string')?[...new Set<string>(ids)]:null;
    }catch{return null;}
  });
  private readonly stagedHeroIds=computed(()=>this.currentModuleEdit()?.ids??this.defaultHeroIds());
  private resolveHeroModules(ids:string[]):WorkspaceHeroModule[]{
    const available=new Map(this.heroModules().map(mod=>[mod.id,mod]));
    return ids.flatMap(id=>{const module=available.get(id);return module?[module]:[];});
  }
  readonly stagedModules=computed(()=>this.resolveHeroModules(this.stagedHeroIds()));
  readonly workspaceEntryPoints=computed(()=>{
    if(!this.auth.authenticated())return [];
    const saved=this.savedHeroIds();
    if(saved===null)return WORKSPACE_ENTRY_POINTS.filter(entry=>this.authorizedRoutes().has(entry.route))
      .map(entry=>({...entry,description:this.entryCopy()[entry.copyIndex]}));
    return this.resolveHeroModules(saved).map(mod=>{
      const original=WORKSPACE_ENTRY_POINTS.find(entry=>entry.route===mod.route);
      return {route:mod.route,name:mod.name,description:original?this.entryCopy()[original.copyIndex]:(mod.description||this.heroModuleCopy().open)};
    });
  });
  readonly heroModuleKey=(module:WorkspaceHeroModule)=>module.id;
  readonly heroModuleLabel=(module:WorkspaceHeroModule)=>module.name;
  readonly searchHeroModules=async(query:string,offset:number,_signal:AbortSignal):Promise<SearchPage<WorkspaceHeroModule>>=>{
    const term=searchKey(query);
    const staged=new Set(this.stagedHeroIds());
    const rows=this.heroModules().filter(mod=>!staged.has(mod.id)&&searchKey(mod.name+' '+mod.id).includes(term));
    return {items:rows.slice(offset,offset+30),...(rows.length>offset+30?{nextOffset:offset+30}:{})};
  };
  toggleModuleEditor(){
    if(this.currentModuleEdit()){this.closeModuleEditor();return;}
    const account=this.workspaceAccount();if(!account)return;
    this.heroModuleSaved.set(false);this.heroModuleError.set(false);
    this.moduleEdit.set({account,ids:this.savedHeroIds()});
  }
  closeModuleEditor(){this.moduleEdit.set(null);this.heroModuleError.set(false);}
  private setStagedHeroIds(ids:string[]|null){
    const current=this.currentModuleEdit();
    if(current)this.moduleEdit.set({account:current.account,ids});
  }
  addHeroModule(module:WorkspaceHeroModule){
    if(!this.heroModules().some(mod=>mod.id===module.id))return;
    this.setStagedHeroIds([...new Set([...this.stagedHeroIds(),module.id])]);
  }
  removeHeroModule(id:string){this.setStagedHeroIds(this.stagedHeroIds().filter(x=>x!==id));}
  moveHeroModule(id:string,direction:-1|1){
    const visible=this.stagedModules();
    const index=visible.findIndex(module=>module.id===id);
    const neighbor=index<0?undefined:visible[index+direction];
    if(!neighbor)return;
    const ids=[...this.stagedHeroIds()];
    const from=ids.indexOf(id), to=ids.indexOf(neighbor.id);
    if(from<0||to<0)return;
    [ids[from],ids[to]]=[ids[to],ids[from]];
    this.setStagedHeroIds(ids);
  }
  resetHeroModules(){this.setStagedHeroIds(null);}
  saveHeroModules(){
    const edit=this.currentModuleEdit();if(!edit)return;
    try{
      const key=WORKSPACE_HERO_MODULES_KEY+edit.account;
      if(edit.ids===null)localStorage.removeItem(key);
      else localStorage.setItem(key,JSON.stringify(edit.ids));
      this.modulePreferenceRevision.update(rev=>rev+1);this.closeModuleEditor();this.heroModuleSaved.set(true);
    }catch{this.heroModuleError.set(true);}
  }
  entryUnavailable(route: string): boolean {
    const docker = this.portalApi.healthSnapshot()?.docker?.[route.slice(1)];
    // Do not block an entry on stale or missing discovery data.
    return docker === 'stopped' || docker === 'not-installed';
  }

  readonly canReadOperations = computed(() => Boolean(this.identity.user()?.id) &&
    this.authorizedRoutes().has('/nextnotify') && this.auth.hasPermission('nextnotify.view'));
  readonly operationFilters = { status: 'unread', priority: 'action' } as const;
  private readonly signatureUpdate=signal<{account:string;time:number}|null>(null);
  readonly recentWorkspaceActions=computed(()=>
    !this.canReadOperations()||!this.operations.hasValue()?[]:this.operations.value().items
      .filter(item=>typeof item.title==='string'&&item.title.trim().length>0)
      .slice().sort((a,b)=>(Date.parse(b.created_at)||0)-(Date.parse(a.created_at)||0))
      .slice(0,3).map(item=>({id:item.id,title:item.title,source:typeof item.source==='string'?item.source:''})));

  readonly operations = resource({
    params: () => this.canReadOperations() ? this.identity.user()?.id : undefined,
    loader: async () => {
      const inbox = await this.notify.inbox({ ...this.operationFilters, size: 3 });
      if (!Number.isInteger(inbox.total) || inbox.total < 0 || !Array.isArray(inbox.items) ||
          !inbox.items.every(item => item.priority === 'action' && !item.read_at && !item.dismissed_at)) {
        throw new Error('Unverified operation list');
      }
      return { total: inbox.total, items: inbox.items, receivedAt:Date.now() };
    }
  });

  readonly canReadLiveSignatures=computed(()=>!!this.workspaceAccount()&&this.auth.hasPermission('nextapproval.view')&&
    this.workspaceEntryPoints().some(entry=>entry.route==='/nextapproval'));
  readonly liveSignatures=resource({
    params:()=>this.canReadLiveSignatures()?this.workspaceAccount()??undefined:undefined,
    loader:async({params:subject,abortSignal})=>{
      const send=async(refresh=false)=>{
        const token=await this.identity.getAccessToken(refresh);
        if(!token||abortSignal.aborted||this.workspaceAccount()!==subject)throw Error('Approval session unavailable');
        return fetch('/api/nextapproval/signing-queue?offset=0',{headers:{Authorization:'Bearer '+token},
          credentials:'omit',cache:'no-store',redirect:'error',signal:abortSignal});
      };
      let response=await send();
      if(response.status===401)response=await send(true);
      if(!response.ok||!response.headers.get('content-type')?.startsWith('application/json'))throw Error('Approval queue unavailable');
      const body=await response.json() as {total:unknown};
      if(abortSignal.aborted||this.workspaceAccount()!==subject||typeof body.total!=='number'||!Number.isSafeInteger(body.total)||body.total<0)throw Error('Approval count unavailable');
      this.signatureUpdate.set({account:subject,time:Date.now()});
      return body.total;
    }
  });
  readonly liveCheckedAt=computed(()=>{
    const signatureUpdate=this.signatureUpdate();
    const checked=Math.max(
      Date.parse(this.portalApi.healthSnapshot()?.checkedAt??'')||0,
      this.canReadOperations()&&this.operations.hasValue()?this.operations.value().receivedAt:0,
      this.canReadLiveSignatures()&&signatureUpdate?.account===this.workspaceAccount()?signatureUpdate?.time??0:0
    );
    return checked?new Date(checked).toLocaleTimeString(this.i18n.lang(),{hour:'2-digit',minute:'2-digit'}):'';
  });
  heroStatus(route:string):{state:string;label:string}{
    const state=this.healthStatus({id:route.slice(1)});
    const labels=this.i18n.lang()==='tr'
      ? {online:'Çalışıyor',offline:'Şu anda kullanılamıyor','not-installed':'Kurulu değil',unknown:'Durum doğrulanmadı'}
      : {online:'Online',offline:'Currently unavailable','not-installed':'Not installed',unknown:'Status unverified'};
    return {state,label:labels[state]};
  }
  refreshLiveWorkspace(){
    if(!this.workspaceAccount())return;
    this.refreshHealth();
    if(this.canReadOperations()&&!this.operations.isLoading())this.operations.reload();
    if(this.canReadLiveSignatures()&&!this.liveSignatures.isLoading())this.liveSignatures.reload();
  }

  private readonly voice = inject(NextVoiceService);
  private readonly platformI18n = inject(PlatformI18nService);
  readonly followCopy = computed(() => WORKSPACE_FOLLOW_COPY[this.i18n.lang()]);
  readonly canReadFollowing = computed(() => Boolean(this.identity.user()?.id) && this.authorizedRoutes().has('/nextvoice'));
  readonly following = resource({
    params: () => this.canReadFollowing() ? this.identity.user()?.id : undefined,
    loader: async () => {
      const page = await firstValueFrom(this.voice.list());
      if (!Array.isArray(page.items) || page.items.some(item => !item || typeof item.id !== 'string' ||
          !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id))) {
        throw new Error('Unverified personal follow list');
      }
      return page.items.slice(0, 3);
    }
  });

  followStatus(record: FeedbackSummary): string {
    const state = record.status === 'RESOLVED' && record.closureState === 'REQUESTED' ? 'WAITING_CONFIRMATION'
      : record.status === 'RESOLVED' && record.closureState === 'CONFIRMED' ? 'CLOSED' : record.status;
    const key = 'voice.status.' + state;
    const label = this.platformI18n.translate(key);
    return label === key ? this.unknownHealth() : label;
  }

  readonly authorizedOnlineCount = computed(() => this.catalog.authorizedHealthModules().filter(module => this.healthStatus(module) === 'online').length);
  readonly offlineHealth = computed(() => WORKSPACE_HEALTH_OFFLINE[this.i18n.lang()]);
  readonly unknownHealth = computed(() => WORKSPACE_HEALTH_UNKNOWN[this.i18n.lang()]);
  readonly checkedAt = computed(() => {
    const snapshot = this.portalApi.healthSnapshot();
    return snapshot ? new Date(snapshot.checkedAt).toLocaleTimeString(this.i18n.lang()) : '';
  });
  readonly healthAuto = signal(true);
  private healthRead?: Promise<void>;

  healthStatus(module: { id: string; enabledInNav?: boolean }): 'online' | 'offline' | 'unknown' | 'not-installed' {
    const snapshot = this.portalApi.healthSnapshot();
    if (!snapshot) return 'unknown';
    const id=module.id.toLowerCase();
    if (snapshot.docker) {
      const state=snapshot.docker[id];
      return state==='running'?'online':state==='stopped'?'offline':state==='not-installed'?'not-installed':'unknown';
    }
    if (snapshot.ids.has(id)) return 'online';
    return snapshot.localDockerUnavailable || module.enabledInNav === false ? 'unknown' : 'offline';
  }

  readonly activeTab = signal<HomeWorkspaceTab>('modules');
  readonly searches = signal<Record<SearchScope, string>>({operations:'',following:'',pinned:'',directory:''});
  searchFor(scope:SearchScope):string { return this.searches()[scope]; }
  setSearch(scope:SearchScope, value:string):void { this.searches.update(current => ({...current,[scope]:value})); }
  readonly todayCopy = computed(() => WORKSPACE_TODAY_COPY[this.i18n.lang()]);
  private readonly routeParams = toSignal(inject(ActivatedRoute).queryParamMap);
  readonly sampleMessageMode = computed(() => {
    const mode = this.routeParams()?.get('messagePreview');
    return mode && this.auth.authenticated() && this.auth.hasPermission('nextmessage.view')
      ? messagePreview(new URLSearchParams({messagePreview:mode})) : null;
  });
  readonly sampleMessageCopy = computed(() => MESSAGE_PREVIEW[this.i18n.lang()] ?? MESSAGE_PREVIEW.en);
  readonly dailyStatus = computed(() => {
    const sample = this.sampleMessageMode();
    if (sample) return {tone:'info',text:this.sampleMessageCopy()[sample==='busy' ? 1 : 0]};
    const lines = WORKSPACE_DAILY_LINES[this.i18n.lang()];
    const inbox = this.canReadOperations() && this.operations.hasValue() ? this.operations.value() : undefined;
    const count = inbox?.total ?? 0;
    const follow = this.canReadFollowing() && this.following.hasValue() ? this.following.value() : [];
    const format = (n:number) => n.toLocaleString(this.i18n.lang());
    const offline = this.offlineModules();
    const awaiting = follow.filter(record=>record.status==='RESOLVED' && record.closureState==='REQUESTED').length;
    const assigned = follow.filter(record=>record.status==='ASSIGNED').length;
    const sourceNames = new Set<string>();
    for (const item of inbox?.items ?? []) {
      const source = typeof item.source === 'string' ? item.source.trim().toLowerCase() : '';
      const module = this.catalog.navModules().find(module => module.id?.toLowerCase() === source || module.name?.toLowerCase() === source);
      if (module?.name) sourceNames.add(module.name);
    }
    const sources = [...sourceNames].slice(0,2).join(', ');
    const actionLine = (index:0|2) => (sources ? sources + ' · ' : '') + lines[index].replace('{n}',format(count));
    if (offline.length) {
      const modules = new Intl.ListFormat(this.i18n.lang(), {style:'long',type:'conjunction'}).format(offline);
      return {tone:'danger',text:this.consoleCopy()[8].replace('{modules}',modules)};
    }
    const live = WORKSPACE_LIVE_LINES[this.i18n.lang()];
    const unread = this.canReadOperations() && !this.notify.failed() ? this.notify.unread() : null;
    const approval = inbox?.items.some(item => item.source?.toLowerCase() === 'nextapproval' &&
      this.authorizedRoutes().has('/nextapproval') && this.auth.hasPermission('nextapproval.view'));
    if (approval) return {tone:'warning',text:live[2]};
    if (count >= 5) return {tone:'warning',text:actionLine(0)};
    if (awaiting) return {tone:'warning',text:'NextVoice · '+lines[1].replace('{n}',format(awaiting))};
    if (count) return {tone:'info',text:actionLine(2)};
    if (unread === 1) return {tone:'info',text:live[0]};
    if (unread && unread > 1) return {tone:'info',text:live[1].replace('{n}',format(unread))};
    if (assigned) return {tone:'info',text:'NextVoice · '+lines[4].replace('{n}',format(assigned))};
    if (follow.length) return {tone:'info',text:'NextVoice · '+lines[3].replace('{n}',format(follow.length))};
    if (!this.portalApi.healthSnapshot() || !this.knownHealthCount()) return {tone:'neutral',text:this.consoleCopy()[4]};
    return {tone:'success',text:this.consoleCopy()[6]};
  });
  readonly knownHealthCount = computed(() => this.catalog.authorizedHealthModules().filter(module => this.healthStatus(module) !== 'unknown').length);
  readonly offlineModules = computed(() => this.catalog.authorizedHealthModules()
    .filter(module => this.healthStatus(module) === 'offline').map(module => module.name));
  readonly filteredOperations = computed(() => (this.operations.hasValue() ? this.operations.value().items : [])
    .filter(record => this.matchesSearch('operations',record.title,record.source)));
  readonly filteredFollowing = computed(() => (this.following.hasValue() ? this.following.value() : [])
    .filter(record => this.matchesSearch('following',record.title,record.trackingNumber,this.followStatus(record))));
  readonly filteredPinned = computed(() => this.catalog.pinnedModules()
    .filter(module => this.matchesSearch('pinned',module.name,module.id,this.i18n.t(module.descKey),this.category(module))));
  readonly filterMode = signal<CatalogFilter>('active');
  readonly directorySearching = computed(() => Boolean(this.searchFor('directory').trim()));

  readonly filteredModules = computed(() => {
    const mode = this.directorySearching() ? 'all' : this.filterMode();
    const query = this.searchFor('directory').trim().split(/\s+/).map(searchKey).filter(Boolean);
    return this.catalog.modules().filter((m) => {
      if (mode === 'active' && m.maturity === 'planned') return false;
      if (mode === 'planned' && m.maturity !== 'planned') return false;
      const copy = moduleDesignCopy(m.id, this.i18n.lang());
      const text = searchKey([m.name, m.id, this.i18n.t(m.descKey), this.category(m), m.sectionLabel, copy?.[0], copy?.[1]].join(' '));
      return query.every(word => text.includes(word));
    });
  });

  readonly filteredHealth = computed(() => this.catalog.authorizedHealthModules().filter(module =>
    this.matchesSearch('directory',module.name,module.id,this.category(module),module.sectionLabel)));
  readonly filteredServices = computed(() => this.catalog.serviceLinks().filter(service =>
    this.matchesSearch('directory',service.label,service.id,service.category,service.url)));

  category(module: {sectionKey?:string;sectionLabel?:string}):string {
    const label=module.sectionKey ? this.i18n.t(module.sectionKey) : '';
    return label && label!==module.sectionKey ? label : module.sectionLabel || this.consoleCopy()[7];
  }

  private matchesSearch(scope:SearchScope,...values: Array<string|undefined>): boolean {
    const lang = this.i18n.lang();
    const query = this.searches()[scope].trim().toLocaleLowerCase(lang);
    return !query || values.some(value => value?.toLocaleLowerCase(lang).includes(query));
  }

  constructor() {
    effect(onCleanup => {
      const tab = this.activeTab();
      if (!this.auth.authenticated() || (tab === 'health' && !this.healthAuto())) return;
      const timer = setInterval(() => {if(document.visibilityState!=='hidden')this.refreshHealth();}, tab === 'health' ? 10_000 : 30_000);
      onCleanup(() => clearInterval(timer));
    });
    effect(onCleanup=>{
      if(!this.workspaceAccount())return;
      const refresh=()=>{if(document.visibilityState!=='hidden')this.refreshLiveWorkspace();};
      const timer=setInterval(refresh,60_000);
      document.addEventListener('visibilitychange',refresh);
      onCleanup(()=>{clearInterval(timer);document.removeEventListener('visibilitychange',refresh);});
    });
  }

  moveWorkspaceTab(event: KeyboardEvent):void {
    const keys=['Home','End','ArrowLeft','ArrowRight'];
    if (!keys.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    const group=event.currentTarget as HTMLElement;
    const order:readonly HomeWorkspaceTab[]=['modules','health','services'];
    const current=order.indexOf(this.activeTab());
    const rtl=group.closest('[dir]')?.getAttribute('dir')==='rtl';
    const step=(event.key==='ArrowRight' ? 1 : -1) * (rtl ? -1 : 1);
    const next=order[event.key==='Home' ? 0 : event.key==='End' ? order.length-1 : (current+step+order.length)%order.length];
    event.preventDefault();
    if (next==='health') this.openHealth(); else this.activeTab.set(next);
    group.querySelector<HTMLElement>('#workspace-tab-'+next)?.focus();
  }

  openHealth(): void {
    this.activeTab.set('health');
    this.refreshHealth();
  }

  refreshHealth(): void {
    if (this.healthRead || !this.auth.authenticated()) return;
    this.healthRead = this.portalApi.refreshLiveModuleRegistry().finally(() => { this.healthRead = undefined; });
  }
}


