import { HttpClient, HttpContext } from '@angular/common/http';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';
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

export function sidebarModuleHealth(docker: DockerModuleState | undefined, reportedRunning: boolean): 'running'|'stopped'|'unknown'|null {
  if(docker==='not-installed')return null;
  if(docker)return docker;
  return reportedRunning?'running':null;
}

export type DockerModuleState = 'running' | 'stopped' | 'not-installed' | 'unknown';
export const LOCAL_PILOT_TOTALS = { nexthuman:1, nextledger:4 } as const;
export type LocalPilotId = keyof typeof LOCAL_PILOT_TOTALS;
type PortalHealthSnapshot = {
  ids: ReadonlySet<string>; checkedAt: string;
  docker?: Readonly<Record<string,DockerModuleState>>; verifiedDocker?: Readonly<Record<string,DockerModuleState>>; pilots?: Partial<Record<LocalPilotId,number>>; localDockerUnavailable?: boolean;
};

export function readDockerSnapshot(value: unknown, now = Date.now()): PortalHealthSnapshot | null {
  if (!value || typeof value !== 'object') return null;
  const doc = value as {source?: unknown; verified?: unknown; checkedAt?: unknown; states?: unknown; pilots?: unknown};
  if (doc.source !== 'local-docker' || doc.verified !== true || typeof doc.checkedAt !== 'string' ||
    !doc.states || typeof doc.states !== 'object' || Array.isArray(doc.states)) return null;
  const age = now - Date.parse(doc.checkedAt);
  if (!Number.isFinite(age) || age < -10_000 || age > 25_000) return null;
  const safe = new Set(['running','stopped','not-installed','unknown']);
  const states: Record<string,DockerModuleState> = Object.create(null);
  const entries = Object.entries(doc.states);
  if (entries.length > 80 || !entries.length) return null;
  for (const [id,value] of entries) {
    if (!/^next[a-z]+$/.test(id) || typeof value !== 'string' || !safe.has(value)) return null;
    states[id] = value as DockerModuleState;
  }
  const pilots: Partial<Record<LocalPilotId,number>> = {};
  if (doc.pilots && typeof doc.pilots === 'object') {
    const supplied = doc.pilots as Record<string,unknown>;
    for (const id of ['nexthuman','nextledger'] as const) {
      const n = supplied[id];
      if (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= LOCAL_PILOT_TOTALS[id]) pilots[id] = n;
    }
  }
  return {ids:new Set(entries.filter(([,v])=>v==='running').map(([id])=>id)),checkedAt:doc.checkedAt,docker:states,pilots};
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
  private readonly destroyRef = inject(DestroyRef);

  readonly portalHomeUrl = signal<string>('https://nextlife.harran.edu.tr/home');
  readonly apiBaseUrl = signal<string>('/api');
  readonly themeManifestUrl = signal<string>('/api/nextdesign/theme');
  readonly themeFallbackUrl = signal<string>('assets/nextdesign/theme-manifest.json');
  readonly healthSnapshot = signal<PortalHealthSnapshot | null>(null);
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
    const poll = setInterval(() => void this.refreshLiveModuleRegistry(), 15_000);
    this.destroyRef.onDestroy(() => clearInterval(poll));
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
        this.refreshLiveModuleRegistry()
      ]);
      await this.refreshOperationalSummaries();
      this.lastSyncedAt.set(new Date().toTimeString().slice(0, 8));
    } finally {
      this.syncing.set(false);
    }
  }

  private async confirmNavigable(liveIds: ReadonlySet<string>): Promise<Set<string>> {
        const navigable = new Set(liveIds);
        // The NextVoice workspace is available to any signed-in user. Its
        // protected feedback endpoint is not an authority for menu visibility.
        if (!this.auth.authenticated()) navigable.delete('nextvoice');
        // Liveness is public. For these independently authorized services a
        // protected HEAD check proves the current account can reach its API.
        await Promise.all([
          ['nextlog', 'nextlog/dashboard/summary'],
          ['nextsupport', 'nextsupport/dashboard'],
          ['nextorg', 'nextorg/institutions'],
          ['nextproject', 'nextproject/projects'],
          ['nextresult', 'nextresult/assessments'],
          ['nextnotify', 'nextnotify/count'],
          ['nextai', 'nextai/models'],
          ['nextcontribution', 'nextcontribution/me']
        ].map(async ([id, endpoint]) => {
          if (!liveIds.has(id)) return;
          if (!this.auth.hasPermission(id + '.view')) {
            navigable.delete(id);
            return;
          }
          try {
            const url = `${this.apiBaseUrl()}/${endpoint}`;
            // NextNotify only implements GET; the count carries no notification contents.
            const opts={context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)};
            const request = id === 'nextnotify' ? this.http.get(url,opts) : this.http.head(url,opts);
            await firstValueFrom(request.pipe(timeout(3_000)));
          } catch {
            navigable.delete(id);
          }
        }));
    return navigable;
  }

  async refreshLiveModuleRegistry(): Promise<void> {
    const local = ['nextlife.localhost','localhost','127.0.0.1'].includes(window.location.hostname);
    const quietProbe = { context: new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST, true) };
    if (local) {
      try {
        const data = await firstValueFrom(this.http.get<unknown>(
          '/assets/local-docker-health/snapshot.json?t=' + Date.now(), quietProbe).pipe(timeout(1_500)));
        const snapshot=readDockerSnapshot(data);
        if (snapshot?.docker) {
          const docker={...snapshot.docker};
          const ids=new Set(snapshot.ids);
          // The separately deployed, loopback-only Java pilot is not the Compose module.
          // Its exact local gateway health can prove that this menu entry is installed.
          if(window.location.hostname==='nextlife.localhost'&&docker['nextshield']!=='running'){
            try{
              const shield=await firstValueFrom(this.http.get<{status?:string;service?:string;scope?:string}>(
                '/api/nextshield/health',{context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)}).pipe(timeout(1000)));
              if(shield.status==='ok'&&shield.service==='nextshield'&&shield.scope==='local-synthetic-java-mtls'){
                docker['nextshield']='running';ids.add('nextshield');
              }
            }catch { /* A missing pilot response is not reported as running. */ }
          }
          this.catalog.offlineIds.set(this.catalog.configuredHealthModules()
            .filter(m=>docker[m.id]==='stopped'||docker[m.id]==='not-installed').map(m=>m.id));
          this.catalog.lastCheckedAt.set(snapshot.checkedAt.slice(11,19));
          this.catalog.confirmedActiveModules.set(await this.confirmNavigable(ids));
          this.healthSnapshot.set({...snapshot,ids,docker,verifiedDocker:snapshot.docker});
          this.registrySource.set('live-api');
          return;
        }
      } catch { /* A missing collector is not proof a container is stopped. */ }
    }
    try {
      const res = await firstValueFrom(
        this.http.get<LiveModuleRegistryResponse>(`${this.apiBaseUrl()}/modules`, quietProbe).pipe(timeout(5_000))
      );
      if (res && Array.isArray(res.modules) && typeof res.checkedAt === 'string' && Math.abs(Date.now() - Date.parse(res.checkedAt)) <= 90_000 && res.modules.every(m => m && typeof m.id === 'string')) {
        const liveIds = new Set(res.modules.map((m) => m.id.toLowerCase()));
        const navigable = await this.confirmNavigable(liveIds);
        this.catalog.confirmedActiveModules.set(navigable);
        {
          const offline = this.catalog
            .configuredHealthModules()
            .filter((m) => !local && m.id !== 'nextdesign' && !liveIds.has(m.id))
            .map((m) => m.id);
          this.catalog.offlineIds.set(offline);
        }
        this.catalog.lastCheckedAt.set(
          res.checkedAt ? res.checkedAt.slice(11, 19) : new Date().toTimeString().slice(0, 8)
        );
        this.healthSnapshot.set({ ids: liveIds, checkedAt: res.checkedAt, localDockerUnavailable: local });
        this.registrySource.set('live-api');
        return;
      }
    } catch {
      // Standalone mode without Harran module-registry container
    }
    this.catalog.confirmedActiveModules.set(new Set());
    this.healthSnapshot.set(null);
    this.registrySource.set('local-fallback');
  }

  async refreshOperationalSummaries(): Promise<void> {
    const base = this.apiBaseUrl();


    const updated = await Promise.all(
      DEFAULT_OPERATIONAL_CARDS.filter(card => this.catalog.confirmedActiveModules().has(card.id) && this.auth.hasPermission(`${card.id}.view`)).map(async (card): Promise<OperationalSummaryCard> => {
        const url = card.endpoint.startsWith('/api')
          ? `${base}${card.endpoint.slice(4)}`
          : card.endpoint;
        try {
          const payload = await firstValueFrom(
            this.http.get<Record<string, unknown> | unknown[]>(url, {context: new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)})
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

