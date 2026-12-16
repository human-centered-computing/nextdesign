import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { AuthSessionService, NextIdRuntimeAuthConfig } from './auth-session.service';
import { ModuleCatalogService } from './module-catalog.service';
import { ThemeService } from './theme.service';

export type PortalDataSource = 'live-api' | 'local-fallback';

export interface OperationalSummaryCard {
  id: string;
  name: string;
  icon: string;
  route: string;
  endpoint: string;
  metricKey: string;
  subKey: string;
  liveMetric?: string;
  liveSub?: string;
  source: PortalDataSource;
}

interface NextLifeRuntimeConfig {
  appName?: string;
  apiBaseUrl?: string;
  portalHomeUrl?: string;
  auth?: NextIdRuntimeAuthConfig;
  theme?: {
    provider?: string;
    moduleUrl?: string;
    manifestUrl?: string;
    stylesheetUrl?: string;
    fallbackManifestUrl?: string;
  };
}

interface LiveModuleRegistryResponse {
  modules?: Array<{ id: string }>;
  checkedAt?: string | null;
}

const DEFAULT_OPERATIONAL_CARDS: OperationalSummaryCard[] = [
  {
    id: 'nextrole',
    name: 'NextRole',
    icon: 'RL',
    route: '/nextrole',
    endpoint: '/api/nextrole/summary',
    metricKey: 'home.ops.nextrole.metric',
    subKey: 'home.ops.nextrole.sub',
    source: 'local-fallback'
  },
  {
    id: 'nextlog',
    name: 'NextLog',
    icon: 'LG',
    route: '/nextlog',
    endpoint: '/api/nextlog/dashboard/summary',
    metricKey: 'home.ops.nextlog.metric',
    subKey: 'home.ops.nextlog.sub',
    source: 'local-fallback'
  },
  {
    id: 'nextsupport',
    name: 'NextSupport',
    icon: 'SP',
    route: '/nextsupport',
    endpoint: '/api/nextsupport/dashboard',
    metricKey: 'home.ops.nextsupport.metric',
    subKey: 'home.ops.nextsupport.sub',
    source: 'local-fallback'
  },
  {
    id: 'nextorg',
    name: 'NextOrg',
    icon: 'OR',
    route: '/nextorg',
    endpoint: '/api/nextorg/units',
    metricKey: 'home.ops.nextorg.metric',
    subKey: 'home.ops.nextorg.sub',
    source: 'local-fallback'
  },
  {
    id: 'nextvoice',
    name: 'NextVoice',
    icon: 'VC',
    route: '/nextvoice',
    endpoint: '/api/nextvoice/feedback',
    metricKey: 'home.ops.nextvoice.metric',
    subKey: 'home.ops.nextvoice.sub',
    source: 'local-fallback'
  }
];

@Injectable({ providedIn: 'root' })
export class NextLifePortalApiService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthSessionService);
  private readonly catalog = inject(ModuleCatalogService);
  private readonly theme = inject(ThemeService);

  readonly portalHomeUrl = signal<string>('https://nextlife.harran.edu.tr/home');
  readonly apiBaseUrl = signal<string>('/api');
  readonly themeManifestUrl = signal<string>('/api/nextdesign/theme');
  readonly themeFallbackUrl = signal<string>('assets/nextdesign/theme-manifest.json');
  readonly healthSnapshot = signal<{ ids: ReadonlySet<string>; checkedAt: string } | null>(null);
  readonly registrySource = signal<PortalDataSource>('local-fallback');
  readonly operationalSource = signal<PortalDataSource>('local-fallback');
  readonly operationalCards = signal<OperationalSummaryCard[]>(
    DEFAULT_OPERATIONAL_CARDS.map((c) => ({ ...c }))
  );
  readonly syncing = signal<boolean>(false);
  readonly lastSyncedAt = signal<string>('');

  private initialized = false;

  async bootstrap(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;
    await this.loadRuntimeConfig();
    await this.refreshAll();
  }

  async loadRuntimeConfig(): Promise<void> {
    try {
      const cfg = await firstValueFrom(
        this.http.get<NextLifeRuntimeConfig>('assets/runtime-config.json')
      );
      if (cfg.portalHomeUrl) this.portalHomeUrl.set(cfg.portalHomeUrl);
      if (cfg.apiBaseUrl) this.apiBaseUrl.set(cfg.apiBaseUrl.replace(/\/$/, ''));
      if (cfg.auth) this.auth.configureFromRuntime(cfg.auth);
      if (cfg.theme?.manifestUrl) this.themeManifestUrl.set(cfg.theme.manifestUrl);
      if (cfg.theme?.fallbackManifestUrl) {
        this.themeFallbackUrl.set(cfg.theme.fallbackManifestUrl);
      }
    } catch {
      // Retain built-in Harran defaults
    }
  }

  async refreshAll(): Promise<void> {
    this.syncing.set(true);
    try {
      await Promise.all([
        this.theme.syncFromNextDesign(this.themeManifestUrl(), this.themeFallbackUrl()),
        this.refreshLiveModuleRegistry(),
        this.refreshOperationalSummaries()
      ]);
      this.lastSyncedAt.set(new Date().toTimeString().slice(0, 8));
    } finally {
      this.syncing.set(false);
    }
  }

  async refreshLiveModuleRegistry(): Promise<void> {
    try {
      const res = await firstValueFrom(
        this.http.get<LiveModuleRegistryResponse>(`${this.apiBaseUrl()}/modules`).pipe(timeout(5_000))
      );
      if (res && Array.isArray(res.modules) && typeof res.checkedAt === 'string' && Number.isFinite(Date.parse(res.checkedAt)) && res.modules.every(m => m && typeof m.id === 'string')) {
        const liveIds = new Set(res.modules.map((m) => m.id.toLowerCase()));
        {
          const offline = this.catalog
            .configuredHealthModules()
            .filter((m) => m.id !== 'nextdesign' && !liveIds.has(m.id))
            .map((m) => m.id);
          this.catalog.offlineIds.set(offline);
        }
        this.catalog.lastCheckedAt.set(
          res.checkedAt ? res.checkedAt.slice(11, 19) : new Date().toTimeString().slice(0, 8)
        );
        this.healthSnapshot.set({ ids: liveIds, checkedAt: res.checkedAt });
        this.registrySource.set('live-api');
        return;
      }
    } catch {
      // Standalone mode without Harran module-registry container
    }
    this.healthSnapshot.set(null);
    this.registrySource.set('local-fallback');
  }

  async refreshOperationalSummaries(): Promise<void> {
    const base = this.apiBaseUrl();


    const updated = await Promise.all(
      DEFAULT_OPERATIONAL_CARDS.filter(card => this.auth.hasPermission(`${card.id}.view`)).map(async (card): Promise<OperationalSummaryCard> => {
        const url = card.endpoint.startsWith('/api')
          ? `${base}${card.endpoint.slice(4)}`
          : card.endpoint;
        try {
          const payload = await firstValueFrom(
            this.http.get<Record<string, unknown> | unknown[]>(url)
          );
          const parsed = this.extractOperationalMetric(card.id, payload);
          if (parsed) {
            return {
              ...card,
              liveMetric: parsed.metric,
              liveSub: parsed.sub,
              source: 'live-api'
            };
          }
        } catch {
          // Graceful fallback to local Harran preview values
        }
        return { ...card, source: 'local-fallback' };
      })
    );

    this.operationalCards.set(updated);
    this.operationalSource.set(
      updated.some((c) => c.source === 'live-api') ? 'live-api' : 'local-fallback'
    );
  }

  private extractOperationalMetric(
    id: string,
    payload: Record<string, unknown> | unknown[] | null
  ): { metric: string; sub?: string } | null {
    if (!payload) return null;
    if (Array.isArray(payload)) {
      return { metric: `${payload.length}` };
    }
    if (typeof payload !== 'object') return null;

    if (id === 'nextrole') {
      const mods = this.pickNumber(payload, ['moduleCount', 'modules', 'totalModules']);
      const perms = this.pickNumber(payload, ['permissionCount', 'permissions', 'totalPermissions']);
      if (mods !== null || perms !== null) {
        return { metric: `${mods ?? 0} · ${perms ?? 0}` };
      }
    }
    if (id === 'nextlog') {
      const total = this.pickNumber(payload, ['totalLogs', 'total', 'count', 'entries']);
      if (total !== null) return { metric: total.toLocaleString() };
    }
    if (id === 'nextsupport') {
      const modules = this.pickNumber(payload, ['moduleCount']);
      if (modules !== null) return { metric: `${modules}` };
    }
    if (id === 'nextorg') {
      const items = Array.isArray(payload['items'])
        ? payload['items'].length
        : Array.isArray(payload['units'])
          ? payload['units'].length
          : this.pickNumber(payload, ['total', 'count']);
      if (items !== null) return { metric: `${items}` };
    }
    if (id === 'nextvoice') {
      const items = Array.isArray(payload['items'])
        ? payload['items'].length
        : Array.isArray(payload['feedback'])
          ? payload['feedback'].length
          : this.pickNumber(payload, ['total', 'count']);
      if (items !== null) return { metric: `${items}` };
    }
    return null;
  }

  private pickNumber(obj: Record<string, unknown>, keys: string[]): number | null {
    for (const k of keys) {
      const v = obj[k];
      if (typeof v === 'number' && Number.isFinite(v)) return v;
      if (Array.isArray(v)) return v.length;
    }
    return null;
  }
}

