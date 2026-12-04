import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../nextdesign/services/theme.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { PageHeaderComponent } from '../../nextdesign/components/page-header.component';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';
import { SlideDrawerComponent } from '../../nextdesign/components/slide-drawer.component';

@Component({
  selector: 'nd-design-system-page',
  standalone: true,
  imports: [FormsModule, TranslatePipe, PageHeaderComponent, StatusBadgeComponent, SlideDrawerComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <nd-page-header
      [centered]="true"
      [category]="'nav.section.analysis' | t"
      title="NextDesign"
      [subtitle]="'studio.subtitle' | t"
      maturity="active-pilot"
    >
      <div actions class="studio-actions">
        <button type="button" class="nd-btn nd-btn--soft" (click)="theme.applyRandomHarmony()">
          ✦ {{ 'studio.harmonyBtn' | t }}
        </button>
        <button type="button" class="nd-btn nd-btn--ghost" (click)="theme.resetDefaults()">
          ↺ {{ 'studio.reset' | t }}
        </button>
        <button type="button" class="nd-btn nd-btn--secondary" (click)="sampleDrawerOpen.set(true)">
          {{ 'studio.drawerDemo' | t }}
        </button>
        <button type="button" class="nd-btn nd-btn--primary" (click)="copyActiveExport()">
          {{ copied() ? ('studio.copied' | t) : ('studio.copySnippet' | t) }}
        </button>
      </div>
    </nd-page-header>

    <!-- Live NextDesign Theme Provider API Status -->
    <section class="nd-card provider-bar">
      <div class="provider-bar__meta">
        <span
          class="nd-badge"
          [class.nd-badge--success]="theme.remoteThemeSource() === 'nextdesign-api'"
          [class.nd-badge--info]="theme.remoteThemeSource() !== 'nextdesign-api'"
        >
          <span class="nd-dot" aria-hidden="true"></span>
          {{ ('studio.provider.' + theme.remoteThemeSource()) | t }}
        </span>
        <strong class="provider-bar__title">{{ 'studio.providerTitle' | t }}</strong>
        <code class="nd-mono nd-muted">{{ theme.remoteThemeEndpoint() }}</code>
        <span class="nd-badge nd-badge--primary">v{{ theme.remoteThemeVersion() }}</span>
        @if (theme.remoteThemeSyncedAt()) {
          <span class="nd-mono nd-muted" style="font-size:11.5px">{{ theme.remoteThemeSyncedAt() }}</span>
        }
      </div>
      <button
        type="button"
        class="nd-btn nd-btn--soft nd-btn--sm"
        (click)="theme.syncFromNextDesign()"
      >
        ↻ {{ 'studio.providerSync' | t }}
      </button>
    </section>

    <!-- Personal Saved Theme Profiles Bar -->
    <section class="nd-card profiles-card">
      <div class="profiles-head">
        <div>
          <h2 class="panel-title">{{ 'studio.profilesTitle' | t }}</h2>
          <p class="nd-muted" style="font-size:12.5px; margin-top:2px;">{{ 'studio.profilesHint' | t }}</p>
        </div>
        <form class="profile-form" (ngSubmit)="saveNewProfile()">
          <input
            type="text"
            class="nd-input profile-input"
            name="profileName"
            [ngModel]="newProfileName()"
            (ngModelChange)="newProfileName.set($event)"
            [placeholder]="'studio.profilePlaceholder' | t"
          />
          <button type="submit" class="nd-btn nd-btn--primary nd-btn--sm" [disabled]="!newProfileName().trim()">
            + {{ 'studio.saveProfile' | t }}
          </button>
        </form>
      </div>

      @if (theme.savedProfiles().length > 0) {
        <div class="profile-chips">
          @for (prof of theme.savedProfiles(); track prof.id) {
            <div class="profile-pill">
              <button type="button" class="profile-pill__apply" (click)="theme.applyProfile(prof.id)">
                <span class="profile-dot" [style.background]="prof.config.customPrimary"></span>
                <span>{{ prof.name }}</span>
                <small class="nd-muted">{{ prof.config.mode }}</small>
              </button>
              <button
                type="button"
                class="profile-pill__del"
                (click)="theme.deleteProfile(prof.id)"
                aria-label="Delete profile"
              >
                ✕
              </button>
            </div>
          }
        </div>
      } @else {
        <div class="nd-muted" style="font-size:12.5px">{{ 'studio.profilesEmpty' | t }}</div>
      }
    </section>

    <div class="studio-grid">
      <!-- PANEL 1: Brand Presets, 5 Color Pickers, Star Highlight & WCAG Contrast -->
      <section class="nd-card studio-panel">
        <div class="panel-head">
          <h2 class="panel-title">{{ 'studio.liveControls' | t }}</h2>
          <span class="nd-badge nd-badge--primary">{{ theme.brand() }}</span>
        </div>

        <div class="control-block">
          <span class="nd-label">{{ 'studio.brandPreset' | t }}</span>
          <div class="preset-grid">
            @for (preset of theme.brandPresets; track preset.id) {
              <button
                type="button"
                class="preset-card"
                [class.preset-card--active]="theme.brand() === preset.id"
                (click)="theme.setBrand(preset.id)"
              >
                <span class="preset-swatches" aria-hidden="true">
                  <span [style.background]="preset.swatchPrimary"></span>
                  <span [style.background]="preset.swatchSidebar"></span>
                  <span [style.background]="preset.swatchAccent"></span>
                </span>
                <span class="preset-copy">
                  <strong>{{ preset.name }}</strong>
                  <small>{{ ('studio.preset.' + preset.id) | t }}</small>
                </span>
              </button>
            }
          </div>
        </div>

        <div class="control-block">
          <span class="nd-label">{{ 'studio.customColors' | t }}</span>
          <div class="color-picker-grid">
            <label class="color-picker-card">
              <span class="color-picker-label">{{ 'studio.colorPrimary' | t }}</span>
              <div class="color-input-row">
                <input type="color" class="color-swatch-input" [ngModel]="theme.customPrimary()" (ngModelChange)="theme.setCustomPrimary($event)" />
                <input type="text" class="nd-input nd-mono color-hex-input" [ngModel]="theme.customPrimary()" (ngModelChange)="theme.setCustomPrimary($event)" />
              </div>
            </label>

            <label class="color-picker-card">
              <span class="color-picker-label">{{ 'studio.colorSidebar' | t }}</span>
              <div class="color-input-row">
                <input type="color" class="color-swatch-input" [ngModel]="theme.customSidebar()" (ngModelChange)="theme.setCustomSidebar($event)" />
                <input type="text" class="nd-input nd-mono color-hex-input" [ngModel]="theme.customSidebar()" (ngModelChange)="theme.setCustomSidebar($event)" />
              </div>
            </label>

            <label class="color-picker-card">
              <span class="color-picker-label">{{ 'studio.colorAccent' | t }}</span>
              <div class="color-input-row">
                <input type="color" class="color-swatch-input" [ngModel]="theme.customAccent()" (ngModelChange)="theme.setCustomAccent($event)" />
                <input type="text" class="nd-input nd-mono color-hex-input" [ngModel]="theme.customAccent()" (ngModelChange)="theme.setCustomAccent($event)" />
              </div>
            </label>

            <label class="color-picker-card">
              <div class="color-head-row">
                <span class="color-picker-label">{{ 'studio.colorBg' | t }}</span>
                @if (theme.customBg()) {
                  <button type="button" class="mini-reset" (click)="theme.setCustomBg('')">{{ 'studio.colorClear' | t }}</button>
                }
              </div>
              <div class="color-input-row">
                <input type="color" class="color-swatch-input" [ngModel]="theme.customBg() || '#f3f7fa'" (ngModelChange)="theme.setCustomBg($event)" />
                <input type="text" class="nd-input nd-mono color-hex-input" [ngModel]="theme.customBg()" (ngModelChange)="theme.setCustomBg($event)" placeholder="auto" />
              </div>
            </label>

            <label class="color-picker-card">
              <div class="color-head-row">
                <span class="color-picker-label">{{ 'studio.colorSurface' | t }}</span>
                @if (theme.customSurface()) {
                  <button type="button" class="mini-reset" (click)="theme.setCustomSurface('')">{{ 'studio.colorClear' | t }}</button>
                }
              </div>
              <div class="color-input-row">
                <input type="color" class="color-swatch-input" [ngModel]="theme.customSurface() || '#ffffff'" (ngModelChange)="theme.setCustomSurface($event)" />
                <input type="text" class="nd-input nd-mono color-hex-input" [ngModel]="theme.customSurface()" (ngModelChange)="theme.setCustomSurface($event)" placeholder="auto" />
              </div>
            </label>
          </div>

          <div class="contrast-bar">
            <span class="nd-muted" style="font-size:12.5px">{{ 'studio.contrastRatio' | t }}</span>
            <div class="contrast-readout">
              <span class="contrast-pill-preview" [style.background]="theme.customPrimary()">NextLife Aa</span>
              <strong class="nd-mono">{{ theme.primaryContrastRatio() }}:1</strong>
              <nd-status-badge [variant]="theme.primaryContrastRatio() >= 4.5 ? 'success' : theme.primaryContrastRatio() >= 3 ? 'warning' : 'danger'">
                WCAG {{ theme.primaryContrastGrade() }}
              </nd-status-badge>
            </div>
          </div>
        </div>

        <div class="control-row">
          <div class="control-block">
            <span class="nd-label">{{ 'studio.colorMode' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.mode() === 'light'" (click)="theme.setMode('light')">
                ☀ {{ 'topbar.mode.light' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.mode() === 'dark'" (click)="theme.setMode('dark')">
                ☾ {{ 'topbar.mode.dark' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.mode() === 'high-contrast'" (click)="theme.setMode('high-contrast')">
                ◐ {{ 'topbar.mode.highContrast' | t }}
              </button>
            </div>
          </div>

          <div class="control-block">
            <span class="nd-label">{{ 'studio.starColor' | t }}</span>
            <div class="star-swatches">
              @for (sc of theme.starColors; track sc.id) {
                <button
                  type="button"
                  class="star-dot-btn"
                  [class.star-dot-btn--active]="theme.starColor().toLowerCase() === sc.hex"
                  [style.background]="sc.hex"
                  [title]="sc.label"
                  (click)="theme.setStarColor(sc.hex)"
                >★</button>
              }
              <input
                type="color"
                class="color-swatch-input"
                [ngModel]="theme.starColor()"
                (ngModelChange)="theme.setStarColor($event)"
                [attr.aria-label]="'studio.starColor' | t"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- PANEL 2: Shell Layout, Sidebar Position, Topbar, Patterns, Geometry & Toggles -->
      <section class="nd-card studio-panel">
        <h2 class="panel-title">{{ 'studio.layoutSection' | t }}</h2>

        <div class="control-row">
          <div class="control-block">
            <span class="nd-label">{{ 'studio.sidebarStyle' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.sidebarStyle() === 'dark'" (click)="theme.setSidebarStyle('dark')">
                {{ 'studio.sidebar.dark' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.sidebarStyle() === 'brand'" (click)="theme.setSidebarStyle('brand')">
                {{ 'studio.sidebar.brand' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.sidebarStyle() === 'light'" (click)="theme.setSidebarStyle('light')">
                {{ 'studio.sidebar.light' | t }}
              </button>
            </div>
          </div>

          <div class="control-block">
            <span class="nd-label">{{ 'studio.sidebarPosition' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.sidebarPosition() === 'start'" (click)="theme.setSidebarPosition('start')">
                {{ 'studio.pos.start' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.sidebarPosition() === 'end'" (click)="theme.setSidebarPosition('end')">
                {{ 'studio.pos.end' | t }}
              </button>
            </div>
          </div>
        </div>

        <div class="control-row">
          <div class="control-block">
            <span class="nd-label">{{ 'studio.topbarStyle' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.topbarStyle() === 'glass'" (click)="theme.setTopbarStyle('glass')">
                {{ 'studio.topbar.glass' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.topbarStyle() === 'solid'" (click)="theme.setTopbarStyle('solid')">
                {{ 'studio.topbar.solid' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.topbarStyle() === 'tinted'" (click)="theme.setTopbarStyle('tinted')">
                {{ 'studio.topbar.tinted' | t }}
              </button>
            </div>
          </div>

          <div class="control-block">
            <span class="nd-label">{{ 'studio.bgPattern' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.bgPattern() === 'solid'" (click)="theme.setBgPattern('solid')">
                {{ 'studio.pattern.solid' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.bgPattern() === 'dots'" (click)="theme.setBgPattern('dots')">
                {{ 'studio.pattern.dots' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.bgPattern() === 'grid'" (click)="theme.setBgPattern('grid')">
                {{ 'studio.pattern.grid' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.bgPattern() === 'mesh'" (click)="theme.setBgPattern('mesh')">
                {{ 'studio.pattern.mesh' | t }}
              </button>
            </div>
          </div>
        </div>

        <div class="control-row">
          <div class="control-block">
            <span class="nd-label">{{ 'studio.radius' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.radiusPreset() === 'sharp'" (click)="theme.setRadiusPreset('sharp')">
                {{ 'studio.radius.sharp' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.radiusPreset() === 'modern'" (click)="theme.setRadiusPreset('modern')">
                {{ 'studio.radius.modern' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.radiusPreset() === 'soft'" (click)="theme.setRadiusPreset('soft')">
                {{ 'studio.radius.soft' | t }}
              </button>
            </div>
          </div>

          <div class="control-block">
            <span class="nd-label">{{ 'studio.surface' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.surfaceStyle() === 'bordered'" (click)="theme.setSurfaceStyle('bordered')">
                {{ 'studio.surface.bordered' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.surfaceStyle() === 'elevated'" (click)="theme.setSurfaceStyle('elevated')">
                {{ 'studio.surface.elevated' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.surfaceStyle() === 'flat'" (click)="theme.setSurfaceStyle('flat')">
                {{ 'studio.surface.flat' | t }}
              </button>
            </div>
          </div>
        </div>

        <div class="control-row">
          <div class="control-block">
            <span class="nd-label">{{ 'studio.containerWidth' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.containerWidth() === 'narrow'" (click)="theme.setContainerWidth('narrow')">
                {{ 'studio.width.narrow' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.containerWidth() === 'standard'" (click)="theme.setContainerWidth('standard')">
                {{ 'studio.width.standard' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.containerWidth() === 'full'" (click)="theme.setContainerWidth('full')">
                {{ 'studio.width.full' | t }}
              </button>
            </div>
          </div>

          <div class="control-block">
            <span class="nd-label">{{ 'studio.density' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.density() === 'comfortable'" (click)="theme.setDensity('comfortable')">
                {{ 'topbar.density.comfortable' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.density() === 'compact'" (click)="theme.setDensity('compact')">
                {{ 'topbar.density.compact' | t }}
              </button>
            </div>
          </div>
        </div>

        <div class="slider-grid">
          <label class="slider-item">
            <div class="slider-head">
              <span class="nd-label">{{ 'studio.sidebarWidth' | t }}</span>
              <code class="nd-mono">{{ theme.sidebarWidthPx() }}px</code>
            </div>
            <input type="range" min="220" max="320" step="4" [ngModel]="theme.sidebarWidthPx()" (ngModelChange)="theme.setSidebarWidthPx(+$event)" />
          </label>

          <label class="slider-item">
            <div class="slider-head">
              <span class="nd-label">{{ 'studio.topbarHeight' | t }}</span>
              <code class="nd-mono">{{ theme.topbarHeightPx() }}px</code>
            </div>
            <input type="range" min="52" max="76" step="2" [ngModel]="theme.topbarHeightPx()" (ngModelChange)="theme.setTopbarHeightPx(+$event)" />
          </label>

          <label class="slider-item">
            <div class="slider-head">
              <span class="nd-label">{{ 'studio.logoHeight' | t }}</span>
              <code class="nd-mono">{{ theme.logoHeightPx() }}px</code>
            </div>
            <input type="range" min="28" max="54" step="2" [ngModel]="theme.logoHeightPx()" (ngModelChange)="theme.setLogoHeightPx(+$event)" />
          </label>
        </div>

        <div class="control-block">
          <span class="nd-label">{{ 'studio.visibilitySection' | t }}</span>
          <div class="toggle-grid">
            <label class="toggle-row">
              <input type="checkbox" [ngModel]="theme.showSidebarSearch()" (ngModelChange)="theme.setShowSidebarSearch($event)" />
              <span>{{ 'studio.toggleSearch' | t }}</span>
            </label>
            <label class="toggle-row">
              <input type="checkbox" [ngModel]="theme.showNotificationCounts()" (ngModelChange)="theme.setShowNotificationCounts($event)" />
              <span>{{ 'studio.toggleCounts' | t }}</span>
            </label>
            <label class="toggle-row">
              <input type="checkbox" [ngModel]="theme.showPinnedSection()" (ngModelChange)="theme.setShowPinnedSection($event)" />
              <span>{{ 'studio.togglePinned' | t }}</span>
            </label>
            <label class="toggle-row">
              <input type="checkbox" [ngModel]="theme.showFooter()" (ngModelChange)="theme.setShowFooter($event)" />
              <span>{{ 'studio.toggleFooter' | t }}</span>
            </label>
          </div>
        </div>
      </section>
    </div>

    <div class="studio-grid">
      <!-- PANEL 3: Typography, Reading Comfort, Visual Filters & Accessibility -->
      <section class="nd-card studio-panel">
        <h2 class="panel-title">{{ 'studio.typographySection' | t }}</h2>

        <div class="control-block">
          <span class="nd-label">{{ 'studio.fontFamily' | t }}</span>
          <div class="nd-tabs">
            <button type="button" class="nd-tab" [class.nd-tab--active]="theme.fontPreset() === 'jakarta'" (click)="theme.setFontPreset('jakarta')">Inter + Jakarta</button>
            <button type="button" class="nd-tab" [class.nd-tab--active]="theme.fontPreset() === 'system'" (click)="theme.setFontPreset('system')">System UI</button>
            <button type="button" class="nd-tab" [class.nd-tab--active]="theme.fontPreset() === 'humanist'" (click)="theme.setFontPreset('humanist')">Humanist</button>
            <button type="button" class="nd-tab" [class.nd-tab--active]="theme.fontPreset() === 'mono-tech'" (click)="theme.setFontPreset('mono-tech')">Mono Tech</button>
          </div>
        </div>

        <div class="slider-grid">
          <label class="slider-item">
            <div class="slider-head">
              <span class="nd-label">{{ 'studio.fontSize' | t }}</span>
              <code class="nd-mono">{{ theme.fontSizePx() }}px</code>
            </div>
            <input type="range" min="12" max="18" step="1" [ngModel]="theme.fontSizePx()" (ngModelChange)="theme.setFontSizePx(+$event)" />
          </label>

          <label class="slider-item">
            <div class="slider-head">
              <span class="nd-label">{{ 'studio.lineHeight' | t }}</span>
              <code class="nd-mono">{{ theme.lineHeight() }}</code>
            </div>
            <input type="range" min="1.3" max="1.8" step="0.05" [ngModel]="theme.lineHeight()" (ngModelChange)="theme.setLineHeight(+$event)" />
          </label>
        </div>

        <div class="control-row">
          <div class="control-block">
            <span class="nd-label">{{ 'studio.letterSpacing' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.letterSpacing() === 'normal'" (click)="theme.setLetterSpacing('normal')">
                {{ 'studio.spacing.normal' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.letterSpacing() === 'relaxed'" (click)="theme.setLetterSpacing('relaxed')">
                {{ 'studio.spacing.relaxed' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.letterSpacing() === 'wide'" (click)="theme.setLetterSpacing('wide')">
                {{ 'studio.spacing.wide' | t }}
              </button>
            </div>
          </div>

          <div class="control-block">
            <span class="nd-label">{{ 'studio.visualFilter' | t }}</span>
            <div class="nd-tabs">
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.visualFilter() === 'none'" (click)="theme.setVisualFilter('none')">
                {{ 'studio.filter.none' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.visualFilter() === 'warm'" (click)="theme.setVisualFilter('warm')">
                {{ 'studio.filter.warm' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.visualFilter() === 'grayscale'" (click)="theme.setVisualFilter('grayscale')">
                {{ 'studio.filter.grayscale' | t }}
              </button>
              <button type="button" class="nd-tab" [class.nd-tab--active]="theme.visualFilter() === 'crisp'" (click)="theme.setVisualFilter('crisp')">
                {{ 'studio.filter.crisp' | t }}
              </button>
            </div>
          </div>
        </div>

        <div class="toggle-grid">
          <label class="toggle-row">
            <input type="checkbox" [ngModel]="theme.reducedMotion()" (ngModelChange)="theme.setReducedMotion($event)" />
            <span>{{ 'studio.reducedMotion' | t }}</span>
          </label>
          <label class="toggle-row">
            <input type="checkbox" [ngModel]="theme.strongFocus()" (ngModelChange)="theme.setStrongFocus($event)" />
            <span>{{ 'studio.strongFocus' | t }}</span>
          </label>
        </div>

        <div class="control-block">
          <span class="nd-label">{{ 'studio.language' | t }}</span>
          <div class="nd-tabs">
            @for (lang of i18n.languages; track lang.code) {
              <button type="button" class="nd-tab" [class.nd-tab--active]="i18n.lang() === lang.code" (click)="i18n.setLang(lang.code)">
                {{ lang.nativeName }} ({{ lang.dir.toUpperCase() }})
              </button>
            }
          </div>
        </div>
      </section>

      <!-- PANEL 4: Live Export & JSON Import -->
      <section class="nd-card studio-panel">
        <div class="panel-head">
          <h2 class="panel-title">{{ 'studio.tokensTitle' | t }}</h2>
          <div class="nd-tabs">
            <button type="button" class="nd-tab" [class.nd-tab--active]="exportTab() === 'css'" (click)="exportTab.set('css')">theme.css</button>
            <button type="button" class="nd-tab" [class.nd-tab--active]="exportTab() === 'json'" (click)="exportTab.set('json')">theme.json</button>
          </div>
        </div>

        <div class="swatch-grid">
          @for (tok of tokenSwatches; track tok.varName) {
            <div class="swatch-item">
              <span class="swatch-chip" [style.background]="'var(' + tok.varName + ')'"></span>
              <div class="swatch-meta">
                <strong>{{ tok.label }}</strong>
                <code>{{ tok.varName }}</code>
              </div>
            </div>
          }
        </div>

        <pre class="code-box"><code>{{ activeExportCode() }}</code></pre>

        <div class="export-actions">
          <button type="button" class="nd-btn nd-btn--soft nd-btn--sm" (click)="downloadExport('css')">
            ↓ {{ 'studio.downloadCss' | t }}
          </button>
          <button type="button" class="nd-btn nd-btn--secondary nd-btn--sm" (click)="downloadExport('json')">
            ↓ {{ 'studio.downloadJson' | t }}
          </button>
          <label class="nd-btn nd-btn--ghost nd-btn--sm" style="cursor:pointer;">
            ↑ {{ 'studio.importJson' | t }}
            <input type="file" accept=".json,application/json" style="display:none" (change)="onImportFile($event)" />
          </label>
        </div>

        @if (importMessage()) {
          <div class="nd-banner" [class.nd-banner--success]="importSuccess()" [class.nd-banner--warning]="!importSuccess()">
            <span>{{ importMessage() }}</span>
          </div>
        }
      </section>
    </div>

    <!-- Reusable Component Gallery -->
    <section class="nd-card gallery-section">
      <h2 class="panel-title">{{ 'studio.componentsTitle' | t }}</h2>
      <div class="gallery-grid">
        <div class="gallery-block">
          <h3>{{ 'studio.buttonsTitle' | t }}</h3>
          <div class="demo-row">
            <button type="button" class="nd-btn nd-btn--primary">Primary</button>
            <button type="button" class="nd-btn nd-btn--soft">Soft</button>
            <button type="button" class="nd-btn nd-btn--secondary">Secondary</button>
            <button type="button" class="nd-btn nd-btn--ghost">Ghost</button>
            <button type="button" class="nd-btn nd-btn--danger">Danger</button>
          </div>
        </div>

        <div class="gallery-block">
          <h3>{{ 'studio.badgesTitle' | t }}</h3>
          <div class="demo-row">
            <nd-status-badge maturity="active-pilot" />
            <nd-status-badge maturity="prepared" />
            <nd-status-badge maturity="workspace" />
            <nd-status-badge maturity="planned" />
          </div>
        </div>

        <div class="gallery-block">
          <h3>{{ 'studio.formsTitle' | t }}</h3>
          <div class="form-demo-grid">
            <label class="nd-field">
              <span class="nd-label">Institution Domain</span>
              <input type="text" class="nd-input" [ngModel]="theme.institutionName()" (ngModelChange)="theme.setInstitutionName($event)" />
            </label>
            <label class="nd-field">
              <span class="nd-label">Module Scope</span>
              <select class="nd-select">
                <option>NextVoice</option>
                <option>NextOrg</option>
                <option>NextDeveloper</option>
              </select>
            </label>
          </div>
        </div>

        <div class="gallery-block">
          <h3>{{ 'studio.bannersTitle' | t }}</h3>
          <div class="banner-stack">
            <div class="nd-banner nd-banner--success">
              <span class="nd-banner__title">{{ 'status.healthy' | t }}:</span>
              <span>@hcc/nextdesign-theme</span>
            </div>
            <div class="nd-banner nd-banner--warning">
              <span class="nd-banner__title">NextApproval:</span>
              <span>Human-only release gate</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <nd-slide-drawer
      [open]="sampleDrawerOpen()"
      [title]="'studio.drawerTitle' | t"
      [subtitle]="'studio.drawerSub' | t"
      (closed)="sampleDrawerOpen.set(false)"
    >
      <p class="nd-muted" style="margin-bottom: 14px;">{{ 'studio.drawerBody' | t }}</p>
      <div class="nd-field">
        <label class="nd-label">{{ 'studio.drawerField' | t }}</label>
        <input class="nd-input" value="NextLife Shared Drawer Template" />
      </div>
      <div footer>
        <button type="button" class="nd-btn nd-btn--secondary" (click)="sampleDrawerOpen.set(false)">
          {{ 'studio.close' | t }}
        </button>
      </div>
    </nd-slide-drawer>
  `
})
export class DesignSystemPageComponent {
  readonly theme = inject(ThemeService);
  readonly i18n = inject(I18nService);

  readonly sampleDrawerOpen = signal<boolean>(false);
  readonly copied = signal<boolean>(false);
  readonly exportTab = signal<'css' | 'json'>('css');
  readonly newProfileName = signal<string>('');
  readonly importMessage = signal<string>('');
  readonly importSuccess = signal<boolean>(true);

  readonly activeExportCode = computed(() =>
    this.exportTab() === 'css'
      ? this.theme.getIntegrationSnippet()
      : this.theme.getJsonManifest()
  );

  readonly tokenSwatches = [
    { label: 'Primary', varName: '--nd-primary' },
    { label: 'Sidebar', varName: '--nd-sidebar-bg' },
    { label: 'Accent', varName: '--nd-sidebar-active-accent' },
    { label: 'Star', varName: '--nd-star-color' },
    { label: 'Surface', varName: '--nd-surface' },
    { label: 'Canvas', varName: '--nd-bg' }
  ];

  saveNewProfile(): void {
    const name = this.newProfileName().trim();
    if (!name) return;
    this.theme.saveProfile(name);
    this.newProfileName.set('');
  }

  onImportFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const ok = this.theme.importJsonManifest(text);
      this.importSuccess.set(ok);
      this.importMessage.set(this.i18n.t(ok ? 'studio.importOk' : 'studio.importErr'));
      setTimeout(() => this.importMessage.set(''), 3500);
    };
    reader.readAsText(file);
    input.value = '';
  }

  async copyActiveExport(): Promise<void> {
    const snippet = this.activeExportCode();
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(snippet);
      }
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1800);
  }

  downloadExport(kind: 'css' | 'json'): void {
    const content =
      kind === 'css' ? this.theme.getIntegrationSnippet() : this.theme.getJsonManifest();
    const mime = kind === 'css' ? 'text/css;charset=utf-8' : 'application/json;charset=utf-8';
    const filename = kind === 'css' ? 'nextdesign-theme.css' : 'nextdesign-theme.json';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}

