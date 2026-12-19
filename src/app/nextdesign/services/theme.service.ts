import { TOPBAR_FINISHES, cleanTopbarOpacity, cleanTopbarTone, effectiveTopbarOpacity, finishRange, type NdTopbarStyle, type TopbarOpacity, type TopbarTone } from './topbar-finish';
import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

const VIEW_MODES = ['light', 'twilight', 'dark', 'high-contrast'] as const;
export type NdColorMode = typeof VIEW_MODES[number];
export const TWILIGHT_LABEL = { tr: 'Alacakaranlık', en: 'Twilight', de: 'Dämmerung', ar: 'الشفق', ku: 'Şeveq', es: 'Crepúsculo', ja: '薄暮', 'zh-CN': '暮光' } as const;
export const APPEARANCE_LABEL = { tr: 'Görünümü değiştir', en: 'Change appearance', de: 'Darstellung wechseln', ar: 'تغيير المظهر', ku: 'Xuyangê biguherîne', es: 'Cambiar apariencia', ja: '外観を切り替える', 'zh-CN': '切换外观' } as const;
export type NdBrandPreset = 'nextlife' | 'anatolia' | 'civic' | 'cobalt' | 'plum' | 'slate' | 'lumen' | 'terracotta' | 'tidal' | 'orchid' | 'custom';
export const WORKSPACE_LAYOUTS = ['horizon', 'atelier', 'reading', 'control', 'forum'] as const;
export type NdWorkspaceLayout = typeof WORKSPACE_LAYOUTS[number];
export type NdDensity = 'comfortable' | 'compact';
export type NdSidebarStyle = 'dark' | 'brand' | 'light';
export type NdSidebarPosition = 'start' | 'end';
export type NdPanelSide = 'left' | 'right';
export const WORKSPACE_PANEL_IDS = ['tools', 'humanAi', 'notifications', 'messages'] as const;
export type NdWorkspacePanelId = typeof WORKSPACE_PANEL_IDS[number];
export type NdPanelOverrides = Partial<Record<NdWorkspacePanelId, NdPanelSide>>;
export type { NdTopbarStyle } from './topbar-finish';
export type NdBgPattern = 'solid' | 'dots' | 'grid' | 'mesh';
export type NdVisualFilter = 'none' | 'warm' | 'grayscale' | 'crisp';
export type NdLetterSpacing = 'normal' | 'relaxed' | 'wide';
export type NdRadiusPreset = 'sharp' | 'modern' | 'soft';
export type NdSurfaceStyle = 'bordered' | 'elevated' | 'flat';
export type NdFontPreset = 'jakarta' | 'system' | 'humanist' | 'mono-tech';
export type NdContainerWidth = 'narrow' | 'standard' | 'full';
export type NdRemoteThemeSource = 'nextdesign-api' | 'local-manifest' | 'builtin-default';

export interface NextDesignThemeManifest {
  version: string;
  provider: string;
  themePackage?: string;
  institution?: string;
  stylesheetUrl?: string;
  defaults?: Partial<CustomThemeConfig>;
  cssVariables?: Record<string, string>;
}

export interface BrandPresetOption {
  id: Exclude<NdBrandPreset, 'custom'>;
  name: string;
  institutionHint: string;
  swatchPrimary: string;
  swatchSidebar: string;
  swatchAccent: string;
}

export interface StarColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface CustomThemeConfig {
  mode: NdColorMode;
  brand: NdBrandPreset;
  workspaceLayout: NdWorkspaceLayout;
  density: NdDensity;
  sidebarStyle: NdSidebarStyle;
  sidebarPosition: NdSidebarPosition;
  sharedPanelSide: NdPanelSide;
  panelSides: NdPanelOverrides;
  topbarStyle: NdTopbarStyle;
  topbarOpacity: TopbarOpacity;
  topbarTone: TopbarTone;
  bgPattern: NdBgPattern;
  visualFilter: NdVisualFilter;
  letterSpacing: NdLetterSpacing;
  lineHeight: number;
  logoHeightPx: number;
  radiusPreset: NdRadiusPreset;
  surfaceStyle: NdSurfaceStyle;
  fontPreset: NdFontPreset;
  containerWidth: NdContainerWidth;
  fontSizePx: number;
  sidebarWidthPx: number;
  topbarHeightPx: number;
  reducedMotion: boolean;
  strongFocus: boolean;
  showSidebarSearch: boolean;
  showNotificationCounts: boolean;
  showPinnedSection: boolean;
  showFooter: boolean;
  customPrimary: string;
  customSidebar: string;
  customAccent: string;
  customBg: string;
  customSurface: string;
  starColor: string;
  institutionName: string;
}

export interface SavedThemeProfile {
  id: string;
  name: string;
  savedAt: string;
  config: CustomThemeConfig;
}

const STORAGE_KEY = 'nd_theme_preferences_v3';
const PROFILES_STORAGE_KEY = 'nd_saved_profiles_v1';

const DEFAULT_CONFIG: CustomThemeConfig = {
  mode: 'light',
  brand: 'nextlife',
  workspaceLayout: 'horizon',
  density: 'comfortable',
  sidebarStyle: 'dark',
  sidebarPosition: 'start',
  sharedPanelSide: 'right',
  panelSides: {},
  topbarStyle: 'glass',
  topbarOpacity: {},
  topbarTone: {},
  bgPattern: 'solid',
  visualFilter: 'none',
  letterSpacing: 'normal',
  lineHeight: 1.55,
  logoHeightPx: 44,
  radiusPreset: 'modern',
  surfaceStyle: 'bordered',
  fontPreset: 'jakarta',
  containerWidth: 'standard',
  fontSizePx: 14,
  sidebarWidthPx: 272,
  topbarHeightPx: 64,
  reducedMotion: false,
  strongFocus: false,
  showSidebarSearch: true,
  showNotificationCounts: true,
  showPinnedSection: true,
  showFooter: true,
  customPrimary: '#087f86',
  customSidebar: '#111418',
  customAccent: '#61d4cf',
  customBg: '',
  customSurface: '',
  starColor: '#f5b942',
  institutionName: 'harran.edu.tr'
};

const HARMONY_PALETTES: Array<{ primary: string; sidebar: string; accent: string }> = [
  { primary: '#0f766e', sidebar: '#0b252c', accent: '#5eead4' },
  { primary: '#9a3412', sidebar: '#26140d', accent: '#fdba74' },
  { primary: '#1d4ed8', sidebar: '#0f1d3d', accent: '#93c5fd' },
  { primary: '#7e22ce', sidebar: '#1d1030', accent: '#d8b4fe' },
  { primary: '#be123c', sidebar: '#2a0f18', accent: '#fda4af' },
  { primary: '#15803d', sidebar: '#0c2417', accent: '#86efac' },
  { primary: '#0369a1', sidebar: '#0c2233', accent: '#7dd3fc' }
];

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly brandPresets: BrandPresetOption[] = [
    {
      id: 'nextlife',
      name: 'NextLife Lagoon',
      institutionHint: 'Harran University (Default)',
      swatchPrimary: '#087f86',
      swatchSidebar: '#111418',
      swatchAccent: '#61d4cf'
    },
    {
      id: 'anatolia',
      name: 'Anatolia Warm',
      institutionHint: 'Cultural & Regional Campus',
      swatchPrimary: '#b44c26',
      swatchSidebar: '#261b18',
      swatchAccent: '#f3a678'
    },
    {
      id: 'civic',
      name: 'Civic Forest',
      institutionHint: 'Public & Municipal Sector',
      swatchPrimary: '#176b4c',
      swatchSidebar: '#112821',
      swatchAccent: '#5ed3a1'
    },
    {
      id: 'cobalt',
      name: 'Academic Cobalt',
      institutionHint: 'Research & University Portal',
      swatchPrimary: '#1d56a8',
      swatchSidebar: '#13223b',
      swatchAccent: '#72adff'
    },
    {
      id: 'plum',
      name: 'Bosphorus Plum',
      institutionHint: 'Creative & Innovation Hub',
      swatchPrimary: '#6d28d9',
      swatchSidebar: '#1c1433',
      swatchAccent: '#c4b5fd'
    },
    {
      id: 'slate',
      name: 'Obsidian Slate',
      institutionHint: 'Minimalist Executive Shell',
      swatchPrimary: '#334155',
      swatchSidebar: '#0f172a',
      swatchAccent: '#38bdf8'
    },
    { id: 'lumen', name: 'Lumen Paper', institutionHint: 'Quiet and focused', swatchPrimary: '#54504c', swatchSidebar: '#262427', swatchAccent: '#c2b8ab' },
    { id: 'terracotta', name: 'Terracotta Clay', institutionHint: 'Warm and earthy', swatchPrimary: '#9d452e', swatchSidebar: '#39211e', swatchAccent: '#efaa85' },
    { id: 'tidal', name: 'Tidal Blue', institutionHint: 'Calm and airy', swatchPrimary: '#285986', swatchSidebar: '#142b42', swatchAccent: '#8cc7e7' },
    { id: 'orchid', name: 'Orchid Dusk', institutionHint: 'Vivid and creative', swatchPrimary: '#85477b', swatchSidebar: '#341e36', swatchAccent: '#eab2e0' }
  ];

  readonly starColors: StarColorOption[] = [
    { id: 'gold', label: 'Gold', hex: '#f5b942' },
    { id: 'teal', label: 'Teal', hex: '#2dd4bf' },
    { id: 'coral', label: 'Coral', hex: '#fb7185' },
    { id: 'violet', label: 'Violet', hex: '#a78bfa' },
    { id: 'sky', label: 'Sky', hex: '#38bdf8' }
  ];

  readonly mode = signal<NdColorMode>(DEFAULT_CONFIG.mode);
  readonly brand = signal<NdBrandPreset>(DEFAULT_CONFIG.brand);
  readonly workspaceLayout = signal<NdWorkspaceLayout>(DEFAULT_CONFIG.workspaceLayout);
  readonly density = signal<NdDensity>(DEFAULT_CONFIG.density);
  readonly sidebarStyle = signal<NdSidebarStyle>(DEFAULT_CONFIG.sidebarStyle);
  readonly sidebarPosition = signal<NdSidebarPosition>(DEFAULT_CONFIG.sidebarPosition);
  readonly sharedPanelSide = signal<NdPanelSide>(DEFAULT_CONFIG.sharedPanelSide);
  readonly panelSides = signal<NdPanelOverrides>({});
  readonly topbarStyle = signal<NdTopbarStyle>(DEFAULT_CONFIG.topbarStyle);
  private readonly topbarOpacity = signal<TopbarOpacity>({});
  private readonly topbarTone = signal<TopbarTone>({});
  readonly topbarOpacityMin = computed(() => this.mode() === 'light' ? 62 : 72);
  readonly topbarOpacityValue = computed(() => effectiveTopbarOpacity(this.topbarStyle(), this.topbarOpacity(), this.mode() !== 'light'));
  readonly topbarToneValue = computed(() => {
    const finish = this.topbarStyle();
    return finish === 'glass' ? 50 : this.topbarTone()[finish] ?? 50;
  });
  readonly bgPattern = signal<NdBgPattern>(DEFAULT_CONFIG.bgPattern);
  readonly visualFilter = signal<NdVisualFilter>(DEFAULT_CONFIG.visualFilter);
  readonly letterSpacing = signal<NdLetterSpacing>(DEFAULT_CONFIG.letterSpacing);
  readonly lineHeight = signal<number>(DEFAULT_CONFIG.lineHeight);
  readonly logoHeightPx = signal<number>(DEFAULT_CONFIG.logoHeightPx);
  readonly radiusPreset = signal<NdRadiusPreset>(DEFAULT_CONFIG.radiusPreset);
  readonly surfaceStyle = signal<NdSurfaceStyle>(DEFAULT_CONFIG.surfaceStyle);
  readonly fontPreset = signal<NdFontPreset>(DEFAULT_CONFIG.fontPreset);
  readonly containerWidth = signal<NdContainerWidth>(DEFAULT_CONFIG.containerWidth);
  readonly fontSizePx = signal<number>(DEFAULT_CONFIG.fontSizePx);
  readonly sidebarWidthPx = signal<number>(DEFAULT_CONFIG.sidebarWidthPx);
  readonly topbarHeightPx = signal<number>(DEFAULT_CONFIG.topbarHeightPx);
  readonly reducedMotion = signal<boolean>(DEFAULT_CONFIG.reducedMotion);
  readonly strongFocus = signal<boolean>(DEFAULT_CONFIG.strongFocus);
  readonly showSidebarSearch = signal<boolean>(DEFAULT_CONFIG.showSidebarSearch);
  readonly showNotificationCounts = signal<boolean>(DEFAULT_CONFIG.showNotificationCounts);
  readonly showPinnedSection = signal<boolean>(DEFAULT_CONFIG.showPinnedSection);
  readonly showFooter = signal<boolean>(DEFAULT_CONFIG.showFooter);
  readonly customPrimary = signal<string>(DEFAULT_CONFIG.customPrimary);
  readonly customSidebar = signal<string>(DEFAULT_CONFIG.customSidebar);
  readonly customAccent = signal<string>(DEFAULT_CONFIG.customAccent);
  readonly customBg = signal<string>(DEFAULT_CONFIG.customBg);
  readonly customSurface = signal<string>(DEFAULT_CONFIG.customSurface);
  readonly starColor = signal<string>(DEFAULT_CONFIG.starColor);
  readonly institutionName = signal<string>(DEFAULT_CONFIG.institutionName);

  private readonly http = inject(HttpClient, { optional: true });

  readonly savedProfiles = signal<SavedThemeProfile[]>(this.readProfiles());
  readonly sidebarCollapsed = signal<boolean>(false);
  readonly mobileSidebarOpen = signal<boolean>(false);
  readonly commandPaletteOpen = signal<boolean>(false);
  readonly remoteThemeLoaded = signal<boolean>(false);
  readonly remoteThemeSource = signal<NdRemoteThemeSource>('builtin-default');
  readonly remoteThemeVersion = signal<string>('1.0.0');
  readonly remoteThemeEndpoint = signal<string>('/api/nextdesign/theme');
  readonly remoteThemeSyncedAt = signal<string>('');

  private harmonyIndex = 0;
  private hasUserLocalOverride = false;

  readonly primaryContrastRatio = computed(() =>
    this.computeContrastRatio(this.customPrimary(), '#ffffff')
  );

  readonly primaryContrastGrade = computed(() => {
    const r = this.primaryContrastRatio();
    if (r >= 7) return 'AAA';
    if (r >= 4.5) return 'AA';
    if (r >= 3) return 'AA Large';
    return 'Low';
  });

  constructor() {
    this.restore();

    effect(() => {
      const cfg = this.snapshot();
      this.applyToDom(cfg);
      this.persist(cfg);
    });
  }

  async syncFromNextDesign(
    manifestUrl = '/api/nextdesign/theme',
    fallbackUrl = 'assets/nextdesign/theme-manifest.json'
  ): Promise<boolean> {
    if (!this.http) return false;

    const candidates: Array<{ url: string; source: NdRemoteThemeSource }> = [
      { url: manifestUrl, source: 'nextdesign-api' }
    ];
    if (fallbackUrl && fallbackUrl !== manifestUrl) {
      candidates.push({ url: fallbackUrl, source: 'local-manifest' });
    }

    for (const candidate of candidates) {
      try {
        const manifest = await firstValueFrom(
          this.http.get<NextDesignThemeManifest>(candidate.url)
        );
        if (manifest && manifest.provider === 'nextdesign') {
          this.applyRemoteManifest(manifest, candidate.source, candidate.url);
          return true;
        }
      } catch {
        // Try next candidate
      }
    }

    this.remoteThemeLoaded.set(false);
    this.remoteThemeSource.set('builtin-default');
    return false;
  }

  private applyRemoteManifest(
    manifest: NextDesignThemeManifest,
    source: NdRemoteThemeSource,
    endpoint: string
  ): void {
    this.remoteThemeLoaded.set(true);
    this.remoteThemeSource.set(source);
    this.remoteThemeVersion.set(manifest.version || '1.0.0');
    this.remoteThemeEndpoint.set(endpoint);
    this.remoteThemeSyncedAt.set(new Date().toTimeString().slice(0, 8));

    if (manifest.cssVariables && typeof document !== 'undefined') {
      const lines = Object.entries(manifest.cssVariables)
        .filter(([k, v]) => /^--nd-[a-z0-9-]+$/i.test(k) && typeof v === 'string' && !/[{};<>]|url\s*\(|@import/i.test(v))
        .map(([k, v]) => `  ${k}: ${v.trim()};`);

      if (lines.length > 0) {
        let styleEl = document.getElementById('nd-nextdesign-remote-theme') as HTMLStyleElement | null;
        if (!styleEl) {
          styleEl = document.createElement('style');
          styleEl.id = 'nd-nextdesign-remote-theme';
          document.head.appendChild(styleEl);
        }
        styleEl.textContent = `:root {\n${lines.join('\n')}\n}`;
      }
    }

    if (!this.hasUserLocalOverride && manifest.defaults) {
      this.applyConfig(manifest.defaults);
    }
  }

  snapshot(): CustomThemeConfig {
    return {
      mode: this.mode(),
      brand: this.brand(),
      workspaceLayout: this.workspaceLayout(),
      density: this.density(),
      sidebarStyle: this.sidebarStyle(),
      sidebarPosition: this.sidebarPosition(),
      sharedPanelSide: this.sharedPanelSide(),
      panelSides: { ...this.panelSides() },
      topbarStyle: this.topbarStyle(),
      topbarOpacity: { ...this.topbarOpacity() },
      topbarTone: { ...this.topbarTone() },
      bgPattern: this.bgPattern(),
      visualFilter: this.visualFilter(),
      letterSpacing: this.letterSpacing(),
      lineHeight: this.lineHeight(),
      logoHeightPx: this.logoHeightPx(),
      radiusPreset: this.radiusPreset(),
      surfaceStyle: this.surfaceStyle(),
      fontPreset: this.fontPreset(),
      containerWidth: this.containerWidth(),
      fontSizePx: this.fontSizePx(),
      sidebarWidthPx: this.sidebarWidthPx(),
      topbarHeightPx: this.topbarHeightPx(),
      reducedMotion: this.reducedMotion(),
      strongFocus: this.strongFocus(),
      showSidebarSearch: this.showSidebarSearch(),
      showNotificationCounts: this.showNotificationCounts(),
      showPinnedSection: this.showPinnedSection(),
      showFooter: this.showFooter(),
      customPrimary: this.customPrimary(),
      customSidebar: this.customSidebar(),
      customAccent: this.customAccent(),
      customBg: this.customBg(),
      customSurface: this.customSurface(),
      starColor: this.starColor(),
      institutionName: this.institutionName()
    };
  }

  applyConfig(p: Partial<CustomThemeConfig>): void {
    if (p.mode) this.setMode(p.mode);
    if (p.brand) this.brand.set(p.brand);
    if (p.workspaceLayout) this.setWorkspaceLayout(p.workspaceLayout);
    if (p.density) this.density.set(p.density);
    if (p.sidebarStyle) this.sidebarStyle.set(p.sidebarStyle);
    if (p.sidebarPosition) this.sidebarPosition.set(p.sidebarPosition);
    if (p.sharedPanelSide) this.setSharedPanelSide(p.sharedPanelSide);
    if (p.panelSides !== undefined) {
      const clean: NdPanelOverrides = {};
      for (const id of WORKSPACE_PANEL_IDS) {
        const side = p.panelSides?.[id];
        if (side === 'left' || side === 'right') clean[id] = side;
      }
      this.panelSides.set(clean);
    }
    if (p.topbarStyle) this.setTopbarStyle(p.topbarStyle);
    if (p.topbarOpacity !== undefined) this.topbarOpacity.set(cleanTopbarOpacity(p.topbarOpacity));
    if (p.topbarTone !== undefined) this.topbarTone.set(cleanTopbarTone(p.topbarTone));
    if (p.bgPattern) this.bgPattern.set(p.bgPattern);
    if (p.visualFilter) this.visualFilter.set(p.visualFilter);
    if (p.letterSpacing) this.letterSpacing.set(p.letterSpacing);
    if (typeof p.lineHeight === 'number') this.setLineHeight(p.lineHeight);
    if (typeof p.logoHeightPx === 'number') this.setLogoHeightPx(p.logoHeightPx);
    if (p.radiusPreset) this.radiusPreset.set(p.radiusPreset);
    if (p.surfaceStyle) this.surfaceStyle.set(p.surfaceStyle);
    if (p.fontPreset) this.fontPreset.set(p.fontPreset);
    if (p.containerWidth) this.containerWidth.set(p.containerWidth);
    if (typeof p.fontSizePx === 'number') this.setFontSizePx(p.fontSizePx);
    if (typeof p.sidebarWidthPx === 'number') this.setSidebarWidthPx(p.sidebarWidthPx);
    if (typeof p.topbarHeightPx === 'number') this.setTopbarHeightPx(p.topbarHeightPx);
    if (typeof p.reducedMotion === 'boolean') this.reducedMotion.set(p.reducedMotion);
    if (typeof p.strongFocus === 'boolean') this.strongFocus.set(p.strongFocus);
    if (typeof p.showSidebarSearch === 'boolean') this.showSidebarSearch.set(p.showSidebarSearch);
    if (typeof p.showNotificationCounts === 'boolean') {
      this.showNotificationCounts.set(p.showNotificationCounts);
    }
    if (typeof p.showPinnedSection === 'boolean') this.showPinnedSection.set(p.showPinnedSection);
    if (typeof p.showFooter === 'boolean') this.showFooter.set(p.showFooter);
    if (p.customPrimary) this.customPrimary.set(p.customPrimary);
    if (p.customSidebar) this.customSidebar.set(p.customSidebar);
    if (p.customAccent) this.customAccent.set(p.customAccent);
    if (typeof p.customBg === 'string') this.customBg.set(p.customBg);
    if (typeof p.customSurface === 'string') this.customSurface.set(p.customSurface);
    if (p.starColor) this.starColor.set(p.starColor);
    if (p.institutionName) this.institutionName.set(p.institutionName);
  }

  setMode(mode: NdColorMode): void {
    if (VIEW_MODES.includes(mode)) this.mode.set(mode);
  }

  cycleMode(): void {
    const current = this.mode();
    if (current !== 'high-contrast') this.setMode(current === 'light' ? 'twilight' : current === 'twilight' ? 'dark' : 'light');
  }

  setBrand(brand: NdBrandPreset): void {
    this.brand.set(brand);
    const preset = this.brandPresets.find((p) => p.id === brand);
    if (preset) {
      this.customPrimary.set(preset.swatchPrimary);
      this.customSidebar.set(preset.swatchSidebar);
      this.customAccent.set(preset.swatchAccent);
      this.customBg.set('');
      this.customSurface.set('');
    }
  }

  applyRandomHarmony(): void {
    const p = HARMONY_PALETTES[this.harmonyIndex % HARMONY_PALETTES.length];
    this.harmonyIndex += 1;
    this.customPrimary.set(p.primary);
    this.customSidebar.set(p.sidebar);
    this.customAccent.set(p.accent);
    this.brand.set('custom');
  }

  setCustomPrimary(hex: string): void {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    this.customPrimary.set(hex);
    this.brand.set('custom');
  }

  setCustomSidebar(hex: string): void {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    this.customSidebar.set(hex);
    this.brand.set('custom');
  }

  setCustomAccent(hex: string): void {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    this.customAccent.set(hex);
    this.brand.set('custom');
  }

  setCustomBg(hex: string): void {
    if (hex !== '' && !/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    this.customBg.set(hex);
  }

  setCustomSurface(hex: string): void {
    if (hex !== '' && !/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    this.customSurface.set(hex);
  }

  setStarColor(hex: string): void {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    this.starColor.set(hex);
  }

  setDensity(density: NdDensity): void {
    this.density.set(density);
    this.sidebarWidthPx.set(density === 'compact' ? 248 : 272);
    this.topbarHeightPx.set(density === 'compact' ? 56 : 64);
  }

  setSidebarStyle(style: NdSidebarStyle): void {
    this.sidebarStyle.set(style);
  }

  setWorkspaceLayout(layout: NdWorkspaceLayout): void {
    if (WORKSPACE_LAYOUTS.includes(layout)) this.workspaceLayout.set(layout);
  }

  setSidebarPosition(pos: NdSidebarPosition): void {
    this.sidebarPosition.set(pos);
  }

  setSharedPanelSide(side: NdPanelSide): void {
    if (side === 'left' || side === 'right') this.sharedPanelSide.set(side);
  }

  panelSide(id: NdWorkspacePanelId): NdPanelSide {
    return this.panelSides()[id] ?? this.sharedPanelSide();
  }

  setPanelSide(id: NdWorkspacePanelId, side: NdPanelSide | 'default'): void {
    if (!WORKSPACE_PANEL_IDS.includes(id)) return;
    this.panelSides.update((existing) => {
      const next = { ...existing };
      if (side === 'default') delete next[id];
      else if (side === 'left' || side === 'right') next[id] = side;
      return next;
    });
  }

  setTopbarStyle(style: NdTopbarStyle): void {
    if (TOPBAR_FINISHES.includes(style)) this.topbarStyle.set(style);
  }

  setTopbarOpacity(value: number): void {
    const opacity = finishRange(value, this.topbarOpacityMin());
    if (opacity !== undefined) this.topbarOpacity.update(old => ({...old, [this.topbarStyle()]: opacity}));
  }

  setTopbarTone(value: number): void {
    const style = this.topbarStyle();
    const tone = finishRange(value, 0);
    if (style !== 'glass' && tone !== undefined) this.topbarTone.update(old => ({...old, [style]: tone}));
  }

  setBgPattern(pattern: NdBgPattern): void {
    this.bgPattern.set(pattern);
  }

  setVisualFilter(filter: NdVisualFilter): void {
    this.visualFilter.set(filter);
  }

  setLetterSpacing(spacing: NdLetterSpacing): void {
    this.letterSpacing.set(spacing);
  }

  setLineHeight(val: number): void {
    this.lineHeight.set(Math.round(Math.min(1.8, Math.max(1.3, val)) * 100) / 100);
  }

  setLogoHeightPx(height: number): void {
    this.logoHeightPx.set(Math.min(54, Math.max(28, height)));
  }

  setRadiusPreset(preset: NdRadiusPreset): void {
    this.radiusPreset.set(preset);
  }

  setSurfaceStyle(style: NdSurfaceStyle): void {
    this.surfaceStyle.set(style);
  }

  setFontPreset(preset: NdFontPreset): void {
    this.fontPreset.set(preset);
  }

  setContainerWidth(width: NdContainerWidth): void {
    this.containerWidth.set(width);
  }

  setFontSizePx(size: number): void {
    this.fontSizePx.set(Math.min(18, Math.max(12, size)));
  }

  setSidebarWidthPx(width: number): void {
    this.sidebarWidthPx.set(Math.min(320, Math.max(220, width)));
  }

  setTopbarHeightPx(height: number): void {
    this.topbarHeightPx.set(Math.min(76, Math.max(52, height)));
  }

  setReducedMotion(reduced: boolean): void {
    this.reducedMotion.set(reduced);
  }

  setStrongFocus(enabled: boolean): void {
    this.strongFocus.set(enabled);
  }

  setShowSidebarSearch(show: boolean): void {
    this.showSidebarSearch.set(show);
  }

  setShowNotificationCounts(show: boolean): void {
    this.showNotificationCounts.set(show);
  }

  setShowPinnedSection(show: boolean): void {
    this.showPinnedSection.set(show);
  }

  setShowFooter(show: boolean): void {
    this.showFooter.set(show);
  }

  setInstitutionName(name: string): void {
    this.institutionName.set(name);
  }

  saveProfile(rawName: string): void {
    const name = rawName.trim();
    if (!name) return;
    const entry: SavedThemeProfile = {
      id: `prof-${Date.now()}`,
      name,
      savedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      config: this.snapshot()
    };
    this.savedProfiles.update((list) => {
      const next = [entry, ...list].slice(0, 8);
      this.writeProfiles(next);
      return next;
    });
  }

  applyProfile(id: string): void {
    const found = this.savedProfiles().find((p) => p.id === id);
    if (found) {
      this.applyConfig({ ...found.config, topbarOpacity:found.config.topbarOpacity ?? {}, topbarTone:found.config.topbarTone ?? {} });
    }
  }

  deleteProfile(id: string): void {
    this.savedProfiles.update((list) => {
      const next = list.filter((p) => p.id !== id);
      this.writeProfiles(next);
      return next;
    });
  }

  importJsonManifest(rawJson: string): boolean {
    try {
      const parsed = JSON.parse(rawJson) as Partial<CustomThemeConfig>;
      if (!parsed || typeof parsed !== 'object') return false;
      this.applyConfig(parsed);
      return true;
    } catch {
      return false;
    }
  }

  resetDefaults(): void {
    this.applyConfig(DEFAULT_CONFIG);
  }

  toggleSidebarCollapse(): void {
    this.sidebarCollapsed.update((v) => !v);
  }

  setMobileSidebarOpen(open: boolean): void {
    this.mobileSidebarOpen.set(open);
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpen.update((v) => !v);
  }

  openCommandPalette(): void {
    this.commandPaletteOpen.set(true);
  }

  closeCommandPalette(): void {
    this.commandPaletteOpen.set(false);
  }

  toggleCommandPalette(): void {
    this.commandPaletteOpen.update((v) => !v);
  }

  getIntegrationSnippet(): string {
    const cfg = this.snapshot();
    const radii = this.radiusValues(cfg.radiusPreset);
    const maxW = this.containerWidthValue(cfg.containerWidth);
    const extraBg = cfg.customBg ? `\n  --nd-bg: ${cfg.customBg};` : '';
    const extraSurface = cfg.customSurface ? `\n  --nd-surface: ${cfg.customSurface};` : '';
    return `/* NextDesign Institutional & Personal Theme Override */
@use '@hcc/nextdesign-theme';

:root[data-nd-brand="${cfg.brand}"][data-nd-mode="${cfg.mode}"] {
  --nd-primary: ${cfg.customPrimary};
  --nd-primary-hover: ${this.shadeHex(cfg.customPrimary, -14)};
  --nd-sidebar-bg: ${cfg.customSidebar};
  --nd-sidebar-active-accent: ${cfg.customAccent};
  --nd-star-color: ${cfg.starColor};${extraBg}${extraSurface}
  --nd-sidebar-w: ${cfg.sidebarWidthPx}px;
  --nd-topbar-h: ${cfg.topbarHeightPx}px;
  --nd-logo-h: ${cfg.logoHeightPx}px;
  --nd-content-max-w: ${maxW};
  --nd-font-size-base: ${cfg.fontSizePx}px;
  --nd-line-height: ${cfg.lineHeight};
  --nd-letter-spacing: ${this.letterSpacingValue(cfg.letterSpacing)};
  --nd-radius-sm: ${radii.sm};
  --nd-radius-md: ${radii.md};
  --nd-radius-lg: ${radii.lg};
}`;
  }

  getJsonManifest(): string {
    return JSON.stringify(
      {
        schema: 'https://nextlife.harran.edu.tr/schemas/nextdesign-theme.v1.json',
        package: '@hcc/nextdesign-theme',
        ...this.snapshot()
      },
      null,
      2
    );
  }

  private applyToDom(cfg: CustomThemeConfig): void {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.setAttribute('data-nd-mode', cfg.mode);
    if (cfg.mode === 'twilight') {
      const pigment = cfg.brand === 'custom' ? cfg.customPrimary : this.brandPresets.find(p => p.id === cfg.brand)?.swatchPrimary;
      root.style.setProperty('--nd-twilight-pigment', pigment && /^#[0-9a-f]{6}$/i.test(pigment) ? pigment : '#087f86');
    } else {
      root.style.removeProperty('--nd-twilight-pigment');
    }
    root.setAttribute('data-nd-brand', cfg.brand);
    root.setAttribute('data-nd-workspace-layout', cfg.workspaceLayout);
    root.setAttribute('data-nd-density', cfg.density);
    root.setAttribute('data-nd-sidebar-style', cfg.sidebarStyle);
    root.setAttribute('data-nd-sidebar-pos', cfg.sidebarPosition);
    root.setAttribute('data-nd-topbar-style', cfg.topbarStyle);
    root.setAttribute('data-nd-bg-pattern', cfg.bgPattern);
    root.setAttribute('data-nd-filter', cfg.visualFilter);
    root.setAttribute('data-nd-surface', cfg.surfaceStyle);
    root.setAttribute('data-nd-reduced-motion', cfg.reducedMotion ? 'true' : 'false');
    root.setAttribute('data-nd-strong-focus', cfg.strongFocus ? 'true' : 'false');

    const radii = this.radiusValues(cfg.radiusPreset);
    root.style.setProperty('--nd-radius-sm', radii.sm);
    root.style.setProperty('--nd-radius-md', radii.md);
    root.style.setProperty('--nd-radius-lg', radii.lg);
    root.style.setProperty('--nd-sidebar-w', `${cfg.sidebarWidthPx}px`);
    root.style.setProperty('--nd-topbar-h', `${cfg.topbarHeightPx}px`);
    root.style.setProperty('--nd-logo-h', `${cfg.logoHeightPx}px`);
    root.style.setProperty('--nd-content-max-w', this.containerWidthValue(cfg.containerWidth));
    root.style.setProperty('--nd-font-size-base', `${cfg.fontSizePx}px`);
    root.style.setProperty('--nd-line-height', String(cfg.lineHeight));
    root.style.setProperty('--nd-letter-spacing', this.letterSpacingValue(cfg.letterSpacing));
    root.style.setProperty('--nd-font-sans', this.fontStack(cfg.fontPreset));
    root.style.setProperty('--nd-star-color', cfg.starColor);
    root.style.setProperty('--nd-star-bg', this.hexToRgba(cfg.starColor, 0.2));
    root.style.setProperty('--nd-star-border', this.hexToRgba(cfg.starColor, 0.44));

    if (cfg.customBg && cfg.mode !== 'high-contrast') {
      root.style.setProperty('--nd-bg', cfg.customBg);
    } else {
      root.style.removeProperty('--nd-bg');
    }

    if (cfg.customSurface && cfg.mode !== 'high-contrast') {
      root.style.setProperty('--nd-surface', cfg.customSurface);
    } else {
      root.style.removeProperty('--nd-surface');
    }

    if (cfg.brand === 'custom' && cfg.mode !== 'high-contrast') {
      root.style.setProperty('--nd-primary', cfg.customPrimary);
      root.style.setProperty('--nd-primary-hover', this.shadeHex(cfg.customPrimary, -14));
      root.style.setProperty(
        '--nd-primary-soft',
        this.hexToRgba(cfg.customPrimary, cfg.mode === 'dark' ? 0.18 : 0.11)
      );
      root.style.setProperty('--nd-primary-soft-border', this.hexToRgba(cfg.customPrimary, 0.3));
      root.style.setProperty('--nd-sidebar-bg', cfg.customSidebar);
      root.style.setProperty('--nd-sidebar-bg-deep', this.shadeHex(cfg.customSidebar, -22));
      root.style.setProperty('--nd-sidebar-active-accent', cfg.customAccent);
    } else {
      root.style.removeProperty('--nd-primary');
      root.style.removeProperty('--nd-primary-hover');
      root.style.removeProperty('--nd-primary-soft');
      root.style.removeProperty('--nd-primary-soft-border');
      root.style.removeProperty('--nd-sidebar-bg');
      root.style.removeProperty('--nd-sidebar-bg-deep');
      root.style.removeProperty('--nd-sidebar-active-accent');
    }
  }

  private radiusValues(preset: NdRadiusPreset): { sm: string; md: string; lg: string } {
    switch (preset) {
      case 'sharp':
        return { sm: '5px', md: '7px', lg: '9px' };
      case 'soft':
        return { sm: '14px', md: '18px', lg: '24px' };
      default:
        return { sm: '10px', md: '14px', lg: '18px' };
    }
  }

  private letterSpacingValue(spacing: NdLetterSpacing): string {
    switch (spacing) {
      case 'relaxed':
        return '0.025em';
      case 'wide':
        return '0.055em';
      default:
        return '0em';
    }
  }

  private containerWidthValue(width: NdContainerWidth): string {
    switch (width) {
      case 'narrow':
        return '1120px';
      case 'full':
        return '100%';
      default:
        return '1380px';
    }
  }

  private fontStack(preset: NdFontPreset): string {
    switch (preset) {
      case 'system':
        return 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Arabic", sans-serif';
      case 'humanist':
        return '"Segoe UI", "Trebuchet MS", "Inter", "Noto Sans Arabic", sans-serif';
      case 'mono-tech':
        return '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
      default:
        return '"Inter", "Noto Sans Arabic", ui-sans-serif, system-ui, -apple-system, sans-serif';
    }
  }

  private hexToRgb(hex: string): [number, number, number] {
    const clean = hex.replace('#', '');
    const n = parseInt(clean, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  private hexToRgba(hex: string, alpha: number): string {
    const [r, g, b] = this.hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  private shadeHex(hex: string, delta: number): string {
    const [r, g, b] = this.hexToRgb(hex).map((v) => Math.max(0, Math.min(255, v + delta)));
    return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  }

  private relativeLuminance(hex: string): number {
    const [r, g, b] = this.hexToRgb(hex).map((c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  private computeContrastRatio(hex1: string, hex2: string): number {
    const l1 = this.relativeLuminance(hex1);
    const l2 = this.relativeLuminance(hex2);
    const bright = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return Math.round(((bright + 0.05) / (dark + 0.05)) * 10) / 10;
  }

  /** Commit a user's explicit design before leaving the editor. */
  saveCurrentPreferences(): void {
    this.hasUserLocalOverride = true;
    this.persist(this.snapshot());
  }

  private persist(cfg: CustomThemeConfig): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...cfg, sidebarCollapsed: this.sidebarCollapsed() })
      );
    } catch {
      // Ignore storage errors
    }
  }

  private restore(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw) as Partial<CustomThemeConfig & { sidebarCollapsed: boolean }>;
      this.hasUserLocalOverride = true;
      this.applyConfig(p);
      if (typeof p.sidebarCollapsed === 'boolean') this.sidebarCollapsed.set(p.sidebarCollapsed);
    } catch {
      // Ignore malformed cache
    }
  }

  private readProfiles(): SavedThemeProfile[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const raw = localStorage.getItem(PROFILES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private writeProfiles(list: SavedThemeProfile[]): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }
}

