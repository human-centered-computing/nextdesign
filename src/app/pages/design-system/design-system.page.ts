import { PanelResetIcon } from '../../nextdesign/components/panel-reset-icon.component';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NextDesignPageComponent } from '@platform/features/nextdesign/nextdesign-page.component';
import { designPanelPatch, designResetLabel, DESIGN_PANEL_FIELDS } from '../../nextdesign/services/design-panel-reset';
import { TOPBAR_FINISHES } from '../../nextdesign/services/topbar-finish';
import { ThemeService, TWILIGHT_LABEL } from '../../nextdesign/services/theme.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';


const SETTINGS = {
 tr:['Kişisel ayarlar','Hazır bir tasarımın ayrıntılarını kendine göre ayarla.','Gelişmiş ayarlar','Varsayılan görünüme dön','Geçerli görünüm varsayılana döner. Kaydettiğin profiller silinmez.','Vazgeç','Tema güncellendi.','Tema yenilenemedi.','Tema dosyaları'],
 en:['Personal settings','Fine-tune a design to suit you.','Advanced settings','Restore default appearance','Your current appearance will reset. Saved profiles will stay.','Cancel','Theme refreshed.','Could not refresh theme.','Theme files'],
 de:['Persönliche Einstellungen','Passe dein Design an.','Erweiterte Einstellungen','Standarddarstellung wiederherstellen','Gespeicherte Profile bleiben erhalten.','Abbrechen','Design aktualisiert.','Aktualisierung fehlgeschlagen.','Designdateien'],
 ar:['الإعدادات الشخصية','اضبط تفاصيل التصميم حسب رغبتك.','إعدادات متقدمة','استعادة المظهر الافتراضي','ستبقى الملفات الشخصية المحفوظة.','إلغاء','تم تحديث السمة.','تعذر تحديث السمة.','ملفات السمة'],
 ku:['Mîhengên kesane','Sêwirana xwe li gorî xwe eyar bike.','Mîhengên pêşketî','Xuyanga standard vegerîne','Profîlên tomarkirî dimînin.','Betal bike','Tema nû bû.','Tema nû nebû.','Pelên temayê'],
 es:['Ajustes personales','Ajusta los detalles del diseño a tu gusto.','Ajustes avanzados','Restaurar aspecto predeterminado','Se conservarán los perfiles guardados.','Cancelar','Tema actualizado.','No se pudo actualizar el tema.','Archivos del tema'],
 ja:['個人設定','デザインの詳細を自分好みに調整します。','詳細設定','既定の外観に戻す','保存済みのプロファイルは残ります。','キャンセル','テーマを更新しました。','テーマを更新できませんでした。','テーマファイル'],
 'zh-CN':['个人设置','按你的喜好调整设计细节。','高级设置','恢复默认外观','已保存的配置不会删除。','取消','主题已刷新。','无法刷新主题。','主题文件'],
};
const TOPBAR_ADJUSTMENTS: Record<string, readonly [string, string, string, string]> = {
  tr:['Opaklık','Renk tonu','Açık','Koyu'],
  en:['Opacity','Color tone','Light','Dark'],
  de:['Deckkraft','Farbton','Hell','Dunkel'],
  ar:['عتامة','درجة اللون','فاتح','داكن'],
  ku:['Neşefafî','Tona rengê','Ronî','Tarî'],
  es:['Opacidad','Tono de color','Claro','Oscuro'],
  ja:['不透明度','色の明暗','明るい','暗い'],
  'zh-CN':['不透明度','色调明暗','亮','暗'],
};
@Component({
  selector: 'nd-design-system-page',
  standalone: true,
  imports: [NextDesignPageComponent, FormsModule, TranslatePipe, StatusBadgeComponent, PanelResetIcon],
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [`
    .personal-settings { display:grid; gap:1rem; margin-block:2rem; }
    .settings-intro { padding:clamp(1rem,3vw,2rem); border-radius:var(--nd-radius-lg); background:var(--nd-surface); border:1px solid var(--nd-border); }
    .settings-intro h2 { margin:0; color:var(--nd-text); font-size:clamp(1.35rem,2.5vw,1.85rem); }
    .settings-intro p { margin:.35rem 0 0; color:var(--nd-text-secondary); }
    .settings-more, .settings-files { background:var(--nd-surface); border:1px solid var(--nd-border); border-radius:var(--nd-radius-lg); padding:1rem; }
    .settings-more summary { cursor:pointer; font-weight:700; }
    .settings-tools, .export-actions { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem; margin-block:.8rem; }
    .settings-tools p:empty { display:none; }
    .personal-settings .panel-head {
      display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:start; gap:.65rem;
    }
    .panel-head > .panel-title, .panel-title-group { align-self:center; min-inline-size:0; overflow-wrap:anywhere; }
    .panel-title-group { display:flex; align-items:center; flex-wrap:wrap; gap:.4rem .65rem; }
    .panel-head .panel-reset { inline-size:44px; block-size:44px; padding:0; display:grid; place-items:center; }
    .nextdesign-surface [hidden] { display:none !important; }
    .nextdesign-surface:not(.is-detailed) .design-palette > .control-block:not(.theme-presets),
    .nextdesign-surface:not(.is-detailed) .design-palette .control-row { display:none; }
    .personal-settings { gap:1.1rem; margin-block:1.15rem 2rem; }
    .personal-settings .settings-intro { border:0; background:none; padding:.15rem 0; }
    .personal-settings .settings-intro h2 { letter-spacing:-.035em; }
    .personal-settings .studio-grid { grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr)); gap:1rem; }
    .nextdesign-surface:not(.is-detailed) .studio-grid { grid-template-columns:minmax(0,1fr); }
    .personal-settings .studio-panel { min-inline-size:0; overflow-wrap:anywhere; }
    .nextdesign-surface:not(.is-detailed) .preset-copy small {display:none;}
    .nextdesign-surface:not(.is-detailed) .preset-card {min-block-size:4.15rem;}
    .personal-settings .panel-title {letter-spacing:-.02em;}
    .personal-settings .control-block {min-inline-size:0;}
    .topbar-finish-settings {
      display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11.25rem),1fr));
      align-items:start;gap:.6rem;padding:.7rem;border:1px solid var(--nd-border);border-radius:.75rem;
    }
    .topbar-finish-picker {
      display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:.35rem;
    }
    .topbar-sliders {display:grid;gap:.6rem;min-inline-size:0;}
    .topbar-sliders label {min-inline-size:0;}
    .topbar-sliders input {inline-size:100%;min-inline-size:0;accent-color:var(--nd-primary);}
    .topbar-sliders input:focus-visible {outline:2px solid var(--nd-primary,currentColor);outline-offset:3px;}
    .topbar-slider-ends {display:flex;justify-content:space-between;color:var(--nd-text-secondary);font-size:.76rem;}
    .topbar-finish-option {
      display:grid; grid-template-rows:auto 1fr; gap:.35rem; align-items:center; min-block-size:44px;
      padding:.4rem; min-inline-size:0; border:1px solid var(--nd-border-strong); border-radius:.6rem;
      background:var(--nd-surface); color:var(--nd-text); font:inherit; font-weight:650; cursor:pointer;
      overflow-wrap:anywhere;
    }
    .topbar-finish-option:hover {background:var(--nd-surface-hover);}
    .topbar-finish-option[aria-pressed="true"] {background:var(--nd-primary-soft);border-color:var(--nd-primary);box-shadow:inset 0 0 0 1px var(--nd-primary);}
    .topbar-finish-option:focus-visible {outline:2px solid var(--nd-primary);outline-offset:2px;}
    .topbar-finish-sample {
      display:flex; align-items:center; gap:.18rem; padding:.28rem .35rem; border:1px solid var(--nd-border);
      border-block-end-color:var(--nd-border-strong); border-radius:.26rem;
      background:var(--nd-bg-subtle); color:var(--nd-text-secondary);
    }
    .topbar-finish-sample i {inline-size:.23rem;block-size:.23rem;border-radius:50%;background:currentColor;}
    .topbar-finish-sample i:first-child {margin-inline-end:auto;inline-size:min(57%,1.5rem);border-radius:99px;}
    [data-finish="glass"] .topbar-finish-sample {
      background:repeating-linear-gradient(115deg,var(--nd-bg-subtle) 0 5px,var(--nd-surface) 5px 10px);
    }
    [data-finish="tinted"] .topbar-finish-sample {
      background:linear-gradient(105deg,var(--nd-bg-subtle),color-mix(in srgb,var(--nd-bg-subtle) 75%,var(--nd-primary)));
    }
    @media (forced-colors:active) {
      .topbar-finish-option[aria-pressed="true"] {outline:2px solid Highlight;outline-offset:-2px;}
      .topbar-finish-option:focus-visible {outline:2px solid LinkText;outline-offset:2px;}
    }
    .design-settings-index { display:flex;flex-wrap:wrap;gap:.35rem; margin-block:.75rem .1rem; }
    .design-settings-index button { min-block-size:44px;border:1px solid var(--nd-border);border-radius:999px; }
    .is-detailed .design-settings-index { padding:.45rem;border-radius:.85rem;background:var(--nd-surface);border:1px solid var(--nd-border); }
    .lagoon-day.is-detailed .design-settings-index { background:#fffaf0;border-color:#c8c6ae; }
    .is-detailed .studio-panel .panel-head { padding-block-end:.45rem;border-block-end:1px solid var(--nd-border); }
    .is-detailed .settings-tools :is(.nd-btn,.export-actions button) {min-block-size:44px;}
    .personal-settings [id^="design-"] {scroll-margin-block-start:calc(var(--nd-topbar-h,4rem) + var(--nd-pinned-menu-size,0px) + 1.15rem);}

    .personal-settings .design-accessibility { grid-column:1/-1; }
    .nextdesign-surface.lagoon-day .personal-settings :is(.studio-panel,.profiles-card,.settings-more) {
      background:#fffaf0; border-color:#c8c6ae;
    }

  `],
  template: `
    <div id="nextdesign-surface" class="nextdesign-surface" [class.is-detailed]="workspaceDetail.detailed()" [class.lagoon-day]="theme.brand() === 'nextlife' && theme.mode() === 'light'">
    <nl-nextdesign-page />
    <section class="personal-settings" aria-labelledby="personal-settings-title">
      <header class="settings-intro">
        <h2 id="personal-settings-title">{{ labels()[0] }}</h2>
        <nav class="design-settings-index" [hidden]="!workspaceDetail.detailed()"
          [attr.aria-label]="labels()[0]">
          <button type="button" class="nd-btn nd-btn--ghost" (click)="focusSettings('design-theme-heading')">{{ i18n.lang() === 'tr' ? 'Renk ve tema' : 'Colors and theme' }}</button>
          <button type="button" class="nd-btn nd-btn--ghost" (click)="focusSettings('design-geometry-heading')">{{ i18n.lang() === 'tr' ? 'Geometri' : 'Geometry' }}</button>
          <button type="button" class="nd-btn nd-btn--ghost" (click)="focusSettings('design-type-heading')">{{ i18n.lang() === 'tr' ? 'Yazı ve erişim' : 'Type and access' }}</button>
          <button type="button" class="nd-btn nd-btn--ghost" (click)="focusSettings('design-profile-heading')">{{ i18n.lang() === 'tr' ? 'Profiller' : 'Profiles' }}</button>
          <button type="button" class="nd-btn nd-btn--ghost" (click)="focusSettings('design-files-heading')">{{ labels()[8] }}</button>
        </nav>
      </header>
    <!-- Personal Saved Theme Profiles Bar -->
    <section class="nd-card profiles-card" [hidden]="!workspaceDetail.detailed()">
      <div class="panel-head">
        <div>
          <h2 class="panel-title" id="design-profile-heading" tabindex="-1">{{ 'studio.profilesTitle' | t }}</h2>
          <p class="nd-muted" style="font-size:12.5px; margin-top:2px;">{{ 'studio.profilesHint' | t }}</p>
        </div>
          <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm panel-reset" (click)="resetPanel('profiles')" [attr.aria-label]="resetLabel() + ': ' + ('studio.profilesTitle' | t)" [attr.title]="resetLabel() + ': ' + ('studio.profilesTitle' | t)"><nd-panel-reset-icon /></button>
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
      <section class="nd-card studio-panel design-palette">
        <div class="panel-head">
          <div class="panel-title-group">
            <h2 class="panel-title" id="design-theme-heading" tabindex="-1">{{ 'studio.liveControls' | t }}</h2>
            <span class="nd-badge nd-badge--primary">{{ theme.brand() }}</span>
          </div>
          <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm panel-reset" (click)="resetPanel('appearance')" [attr.aria-label]="resetLabel() + ': ' + ('studio.liveControls' | t)" [attr.title]="resetLabel() + ': ' + ('studio.liveControls' | t)"><nd-panel-reset-icon /></button>
        </div>

        <div class="control-block theme-presets">
          <span class="nd-label">{{ 'studio.brandPreset' | t }}</span>
          <div class="preset-grid">
            @for (preset of theme.brandPresets; track preset.id) {
              <button
                type="button"
                class="preset-card"
                [class.preset-card--active]="theme.brand() === preset.id"
                [attr.aria-pressed]="theme.brand() === preset.id"
                (click)="theme.setBrand(preset.id)"
              >
                <span class="preset-swatches" aria-hidden="true">
                  <span [style.background]="preset.swatchPrimary"></span>
                  <span [style.background]="preset.swatchSidebar"></span>
                  <span [style.background]="preset.swatchAccent"></span>
                </span>
                <span class="preset-copy">
                  <strong>{{ preset.name }}</strong>
                  <small>{{ presetDescription(preset.id, preset.institutionHint, ('studio.preset.' + preset.id) | t) }}</small>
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
              <button type="button" class="nd-tab" [attr.aria-pressed]="theme.mode() === 'twilight'" [class.nd-tab--active]="theme.mode() === 'twilight'" (click)="theme.setMode('twilight')">
                ◒ {{ twilightLabels[i18n.lang()] }}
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
      <section class="nd-card studio-panel design-geometry" [hidden]="!workspaceDetail.detailed()">
        <div class="panel-head">
          <h2 class="panel-title" id="design-geometry-heading" tabindex="-1">{{ 'studio.layoutSection' | t }}</h2>
          <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm panel-reset" (click)="resetPanel('geometry')" [attr.aria-label]="resetLabel() + ': ' + ('studio.layoutSection' | t)" [attr.title]="resetLabel() + ': ' + ('studio.layoutSection' | t)"><nd-panel-reset-icon /></button>
        </div>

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

        <div class="topbar-finish-settings">
          <div class="control-block">
            <span class="nd-label" id="topbar-style-label">{{ 'studio.topbarStyle' | t }}</span>
            <div class="topbar-finish-picker" role="group" aria-labelledby="topbar-style-label">
              @for (finish of topbarFinishes; track finish) {
                <button type="button" class="topbar-finish-option" [attr.data-finish]="finish"
                  [attr.aria-pressed]="theme.topbarStyle() === finish" (click)="theme.setTopbarStyle(finish)">
                  <span class="topbar-finish-sample" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span>{{ ('studio.topbar.' + finish) | t }}</span>
                </button>
              }
            </div>
          </div>

          <div class="topbar-sliders">
            <label class="slider-item">
              <span class="slider-head"><span class="nd-label">{{ topbarAdjustments()[0] }}</span>
                <output>{{ theme.topbarOpacityValue() }}%</output></span>
              <input #opacity type="range" [min]="theme.topbarOpacityMin()" max="100" step="1"
                [value]="theme.topbarOpacityValue()" [attr.aria-label]="topbarAdjustments()[0]"
                [attr.aria-valuetext]="theme.topbarOpacityValue() + '%'"
                [disabled]="theme.mode() === 'high-contrast'" (input)="theme.setTopbarOpacity(opacity.valueAsNumber)" />
            </label>
            @if (theme.topbarStyle() !== 'glass') {
              <label class="slider-item">
                <span class="slider-head"><span class="nd-label">{{ topbarAdjustments()[1] }}</span>
                  <output>{{ theme.topbarToneValue() }}</output></span>
                <input #tone type="range" min="0" max="100" step="1"
                  [value]="theme.topbarToneValue()" [attr.aria-label]="topbarAdjustments()[1]"
                  [disabled]="theme.mode() === 'high-contrast'" (input)="theme.setTopbarTone(tone.valueAsNumber)" />
                <span class="topbar-slider-ends" aria-hidden="true"><span>{{ topbarAdjustments()[2] }}</span><span>{{ topbarAdjustments()[3] }}</span></span>
              </label>
            }
          </div>
        </div>

        <div class="control-row">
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
      <section class="nd-card studio-panel design-accessibility" [hidden]="!workspaceDetail.detailed()">
        <div class="panel-head">
          <h2 class="panel-title" id="design-type-heading" tabindex="-1">{{ 'studio.typographySection' | t }}</h2>
          <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm panel-reset" (click)="resetPanel('typography')" [attr.aria-label]="resetLabel() + ': ' + ('studio.typographySection' | t)" [attr.title]="resetLabel() + ': ' + ('studio.typographySection' | t)"><nd-panel-reset-icon /></button>
        </div>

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
          <select class="nd-select" [attr.aria-label]="'studio.language' | t" [ngModel]="i18n.lang()" (ngModelChange)="i18n.setLang($event)">
            @for (lang of i18n.languages; track lang.code) {
              <option [value]="lang.code">{{ lang.nativeName }}</option>
            }
          </select>
        </div>
      </section>

    </div>
    <details class="settings-more" id="nextdesign-advanced-settings" [hidden]="!workspaceDetail.detailed()" [open]="workspaceDetail.detailed()">
      <summary>{{ labels()[2] }}</summary>
      <div class="settings-tools">
        <button type="button" class="nd-btn nd-btn--soft" [disabled]="syncing()" (click)="refreshTheme()">{{ 'studio.providerSync' | t }}</button>
        <p role="status">{{ syncState() === null ? '' : labels()[syncState() ? 6 : 7] }}</p>
      </div>
      <details class="settings-files" [open]="workspaceDetail.detailed()">
        <summary id="design-files-heading">{{ labels()[8] }}</summary>
        <div class="export-actions">
          <button type="button" class="nd-btn nd-btn--soft nd-btn--sm" (click)="downloadExport('css')">CSS</button>
          <button type="button" class="nd-btn nd-btn--secondary nd-btn--sm" (click)="downloadExport('json')">JSON</button>
          <label class="nd-field"><span>{{ 'studio.importJson' | t }}</span>
            <input type="file" accept=".json,application/json" (change)="onImportFile($event)" />
          </label>
        </div>
        @if (importMessage()) {
          <p role="status">{{ importMessage() }}</p>
        }
      </details>
    </details>
  </section>
    </div>
  `
})
export class DesignSystemPageComponent {
  presetDescription(id: string, fallback: string, translated: string): string {
    if (translated !== 'studio.preset.' + id) return translated;
    return fallback;
  }

  readonly theme = inject(ThemeService);
  readonly workspaceDetail = inject(WorkspaceDetailService);
  readonly i18n = inject(I18nService);
  readonly twilightLabels = TWILIGHT_LABEL;
  readonly topbarFinishes = TOPBAR_FINISHES;
  readonly topbarAdjustments = computed(() => TOPBAR_ADJUSTMENTS[this.i18n.lang()] ?? TOPBAR_ADJUSTMENTS['en']);

  readonly labels = computed(() => SETTINGS[this.i18n.lang()]);
  readonly resetLabel = computed(() => designResetLabel(this.i18n.lang()));
  private readonly entryTheme = this.theme.snapshot();
  private readonly entryLanguage = this.i18n.lang();

  focusSettings(id: string): void {
    const heading = document.getElementById(id);
    heading?.focus({preventScroll:true});
    heading?.scrollIntoView({block:'start'});
  }

  resetPanel(panel: keyof typeof DESIGN_PANEL_FIELDS | 'profiles'): void {
    if (panel === 'profiles') {
      this.newProfileName.set('');
      return;
    }
    this.theme.applyConfig(designPanelPatch(this.entryTheme, DESIGN_PANEL_FIELDS[panel]));
    this.theme.saveCurrentPreferences();
    if (panel === 'typography' && this.i18n.lang() !== this.entryLanguage) {
      this.i18n.setLang(this.entryLanguage);
    }
  }
  readonly syncing = signal(false);
  readonly syncState = signal<boolean | null>(null);
  async refreshTheme(): Promise<void> {
    if (this.syncing()) return;
    this.syncing.set(true);
    this.syncState.set(null);
    try { this.syncState.set(await this.theme.syncFromNextDesign()); }
    catch { this.syncState.set(false); }
    finally { this.syncing.set(false); }
  }
  readonly newProfileName = signal<string>('');
  readonly importMessage = signal<string>('');
  readonly importSuccess = signal<boolean>(true);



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

