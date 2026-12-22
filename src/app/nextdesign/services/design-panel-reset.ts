import type { CustomThemeConfig } from './theme.service';

export const DESIGN_PANEL_FIELDS = {
  appearance: ['brand','mode','customPrimary','customSidebar','customAccent','customBg','customSurface','starColor'],
  geometry: ['sidebarStyle','sidebarPosition','topbarStyle','topbarOpacity','topbarTone','bgPattern','radiusPreset','surfaceStyle','containerWidth','density','sidebarWidthPx','topbarHeightPx','logoHeightPx','showSidebarSearch','showNotificationCounts','showPinnedSection','showFooter'],
  typography: ['fontPreset','fontSizePx','lineHeight','letterSpacing','visualFilter','reducedMotion','strongFocus'],
} as const satisfies Record<string, readonly (keyof CustomThemeConfig)[]>;

export function designPanelPatch<K extends keyof CustomThemeConfig>(baseline: CustomThemeConfig, keys: readonly K[]): Pick<CustomThemeConfig,K> {
  return Object.fromEntries(keys.map(key => [key, baseline[key]])) as Pick<CustomThemeConfig,K>;
}

const RESET = {tr:'Paneli sıfırla',en:'Reset panel',de:'Bereich zurücksetzen',ar:'إعادة ضبط اللوحة',ku:'Panelê ji nû ve saz bike',es:'Restablecer panel',ja:'パネルをリセット', 'zh-CN':'重置面板'} as Record<string,string>;
export function designResetLabel(lang: string): string { return RESET[lang] ?? RESET['en']; }
