import { HttpClient } from '@angular/common/http';
import { Injectable, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from './auth-session.service';

export type ModuleMaturity = 'active-pilot' | 'prepared' | 'workspace' | 'planned';
export type RoleScopeId = 'admin' | 'member' | 'auditor';

export interface NextLifeModuleItem {
  id: string;
  name: string;
  route: string;
  sectionKey: string;
  sectionLabel: string;
  icon: string;
  descKey: string;
  description: string;
  permission: string;
  rawStatus: string;
  maturity: ModuleMaturity;
  enabledInNav: boolean;
  productPath: string;
  configurationPath: string;
  hasRichTemplate: boolean;
}

export interface NativeServiceLink {
  id: string;
  label: string;
  url: string;
  category: string;
}

interface RawRuntimeConfig {
  appName?: string;
  portalHomeUrl?: string;
  auth?: { url?: string; realm?: string; clientId?: string };
  features?: { globalSearch?: boolean };
  serviceLinks?: Record<string, string>;
}

interface RawCatalog {
  institution: string;
  identity: string;
  routing: {
    portalBaseUrl: string;
    homePath: string;
    identityIssuer: string;
  };
  modules: Array<{
    module: string;
    status: string;
    configurationPath: string;
    productPath: string;
    entryUrl: string;
    navigation?: {
      enabled?: boolean;
      id?: string;
      label?: string;
      section?: string;
      icon?: string;
      permission?: string;
      description?: string;
    };
  }>;
}

const PINNED_STORAGE_KEY = 'nd_pinned_modules_v1';
const DEFAULT_PINS = ['nextvoice', 'nextorg', 'nextdeveloper'];
const TOP_PORTAL_MODULE_IDS = new Set(['nextdesign', 'nextsupport']);

const SECTION_MAP: Record<string, string> = {
  'Kimlik ve Yetki': 'nav.section.identity',
  'Veri ve Katılım': 'nav.section.participation',
  'Operasyon': 'nav.section.operations',
  'Analiz ve Sistem': 'nav.section.analysis',
  'Geliştirici': 'nav.section.developer',
  'Güvenlik ve Yönetişim': 'nav.section.governance'
};

const FALLBACK_MODULE_SECTIONS: Record<string, string> = {
  nextperson: 'Kimlik ve Yetki',
  nextagora: 'Veri ve Katılım',
  nextcollect: 'Veri ve Katılım',
  nextform: 'Veri ve Katılım',
  nextknowledge: 'Veri ve Katılım',
  nextview: 'Veri ve Katılım',
  nextvote: 'Veri ve Katılım',
  nextapproval: 'Operasyon',
  nextarchive: 'Operasyon',
  nextdocs: 'Operasyon',
  nextflow: 'Operasyon',
  nextintegration: 'Operasyon',
  nextmessage: 'Operasyon',
  nextnotify: 'Operasyon',
  nextstorage: 'Operasyon',
  nexttask: 'Operasyon',
  nextarchitecture: 'Analiz ve Sistem',
  nextconfig: 'Analiz ve Sistem',
  nextdata: 'Analiz ve Sistem',
  nextdesign: 'Analiz ve Sistem',
  nextdevops: 'Analiz ve Sistem',
  nexthumancenteredtransformationarchitect: 'Analiz ve Sistem',
  nextmonitor: 'Analiz ve Sistem',
  nextopensource: 'Analiz ve Sistem',
  nextreport: 'Analiz ve Sistem',
  nextroadmap: 'Geliştirici',
  nextsearch: 'Analiz ve Sistem',
  nextaudit: 'Güvenlik ve Yönetişim',
  nextcouncil: 'Güvenlik ve Yönetişim',
  nextshield: 'Güvenlik ve Yönetişim',
  nextsecurity: 'Güvenlik ve Yönetişim'
};

const FALLBACK_MODULE_ICONS: Record<string, string> = {
  nextagora: 'AG',
  nextapproval: 'AP',
  nextarchive: 'AR',
  nextarchitecture: 'AC',
  nextaudit: 'AU',
  nextcollect: 'CL',
  nextconfig: 'CF',
  nextcouncil: 'CN',
  nextdata: 'DT',
  nextdesign: 'ND',
  nextdevops: 'DO',
  nextdocs: 'DC',
  nextflow: 'FL',
  nextform: 'FM',
  nexthumancenteredtransformationarchitect: 'HA',
  nextintegration: 'IN',
  nextknowledge: 'KN',
  nextmessage: 'MS',
  nextmonitor: 'MN',
  nextnotify: 'NF',
  nextopensource: 'OS',
  nextperson: 'PS',
  nextreport: 'RP',
  nextroadmap: 'RM',
  nextsearch: 'SR',
  nextsecurity: 'SC',
  nextstorage: 'ST',
  nexttask: 'TK',
  nextview: 'VW',
  nextvote: 'VT'
};

const RICH_TEMPLATES = new Set(['nextdesign', 'nextvoice', 'nextorg', 'nextdeveloper', 'nextid', 'nextroadmap', 'nextnotify']);

const TRANSLATED_DESC_IDS = new Set([
  'nextdesign',
  'nextshield',
  'nextmessage',
  'nextvoice',
  'nextvoicecenter',
  'nextvoiceresponse',
  'nextorg',
  'nextdeveloper',
  'nextid',
  'nextrole',
  'nextproject',
  'nextresult',
  'nextsupport',
  'nextai',
  'nextcode',
  'nextcontribution',
  'nexthuman',
  'nextlog',
  'nextledger'
]);

const DEFAULT_PENDING_COUNTS: Record<string, number> = {
  nextmessage: 5,
  nextvoice: 7,
  nextvoicecenter: 4,
  nextvoiceresponse: 3,
  nextsupport: 6,
  nextapproval: 3,
  nexttask: 4,
  nextnotify: 2,
  nextvote: 1,
  nextaudit: 1,
  nextid: 2,
  nextorg: 1,
  nextrole: 3,
  nextproject: 2,
  nextdeveloper: 4,
  nextai: 2,
  nexthuman: 1,
  nextlog: 2,
  nextledger: 1
};

const ROLE_ALLOWED_MODULES: Record<RoleScopeId, Set<string> | null> = {
  admin: null,
  member: new Set([
    'nextid',
    'nextsupport',
    'nextmessage',
    'nextvoice',
    'nextvoiceresponse',
    'nextdesign'
  ]),
  auditor: new Set([
    'nextid',
    'nextsupport',
    'nextlog',
    'nextledger',
    'nextcontribution',
    'nexthuman',
    'nextdesign'
  ])
};

const PUBLIC_WHEN_SIGNED_OUT = new Set(['nextid', 'nextdesign']);

@Injectable({ providedIn: 'root' })
export class ModuleCatalogService implements OnDestroy {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthSessionService);
  private pollTimer: ReturnType<typeof setInterval> | null = null;

  readonly institution = signal<string>('harran.edu.tr');
  readonly portalBaseUrl = signal<string>('https://nextlife.harran.edu.tr');
  readonly identityIssuer = signal<string>('https://nextid.harran.edu.tr/realms/harranuniversity');
  readonly globalSearchEnabled = signal<boolean>(true);
  readonly modules = signal<NextLifeModuleItem[]>([]);
  readonly pinnedIds = signal<string[]>(this.readPins());
  readonly pendingCounts = signal<Record<string, number>>({});
  readonly roleScope = signal<RoleScopeId>('admin');
  readonly offlineIds = signal<string[]>([]);
  readonly confirmedActiveModules = signal<ReadonlySet<string>>(new Set());
  readonly autoPoll = signal<boolean>(false);
  readonly lastCheckedAt = signal<string>(this.formatTime(new Date()));
  readonly loaded = signal<boolean>(false);

  readonly serviceLinks = signal<NativeServiceLink[]>([
    {
      id: 'nextidAdmin',
      label: 'NextID Keycloak Admin',
      url: 'https://nextid.harran.edu.tr/admin/master/console/#/harranuniversity',
      category: 'Identity'
    },
    {
      id: 'nextdocs',
      label: 'NextDocs Native Service',
      url: 'https://nextdocs.harran.edu.tr',
      category: 'Documents'
    },
    {
      id: 'nextstorage',
      label: 'NextStorage Object API',
      url: 'https://nextstorage.harran.edu.tr',
      category: 'Storage'
    },
    {
      id: 'nextstorageConsole',
      label: 'NextStorage Console',
      url: 'https://nextstorage-console.harran.edu.tr/login',
      category: 'Storage'
    },
    {
      id: 'nextmessage',
      label: 'NextMessage Native',
      url: 'https://nextmessage.harran.edu.tr',
      category: 'Communication'
    }
  ]);

  /** All configured enabled modules before live health / auth filtering (for health matrix) */
  readonly configuredHealthModules = computed(() =>
    this.modules().filter(
      (m) => m.enabledInNav || m.id === 'nextdesign' || m.id === 'nextmessage'
    )
  );

  /** The Home health view includes owned offline modules, never unauthorized rows. */
  readonly authorizedHealthModules = computed(() => {
    if (!this.auth.authenticated()) return [];
    const allowed = ROLE_ALLOWED_MODULES[this.roleScope()];
    return this.configuredHealthModules().filter(module =>
      (!allowed || allowed.has(module.id)) &&
      this.auth.hasPermission(module.id === 'nextvoice' || module.id === 'nextvoiceresponse'
        ? undefined : module.permission || `${module.id}.view`));
  });

  readonly totalPendingCount = computed(() => {
    const counts = this.pendingCounts();
    return this.navModules().reduce((sum, m) => sum + (counts[m.id] || 0), 0);
  });

  /** Active, healthy, and role-authorized modules shown in shared Sidebar */
  readonly navModules = computed(() => {
    const allowed = ROLE_ALLOWED_MODULES[this.roleScope()];
    const offline = new Set(this.offlineIds());
    const signedIn = this.auth.authenticated();

    const visible = this.configuredHealthModules().filter((m) => {
      if (offline.has(m.id) || !this.confirmedActiveModules().has(m.id)) return false;
      if (!signedIn && !PUBLIC_WHEN_SIGNED_OUT.has(m.id)) return false;
      return this.auth.hasPermission(m.id === 'nextvoice' || m.id === 'nextvoiceresponse' ? undefined : m.permission || `${m.id}.view`) && (allowed ? allowed.has(m.id) : true);
    });
    const monitor = visible.find(m => m.id === 'nextmonitor');
    if (!monitor) return visible;
    const ordered = visible.filter(m => m !== monitor);
    const firstInSection = ordered.findIndex(m => m.sectionKey === monitor.sectionKey);
    ordered.splice(firstInSection === -1 ? ordered.length : firstInSection, 0, monitor);
    return ordered;
  });

  roleModuleCount(role: RoleScopeId): number {
    const allowed = ROLE_ALLOWED_MODULES[role];
    const offline = new Set(this.offlineIds());
    return this.configuredHealthModules().filter((m) => {
      if (offline.has(m.id)) return false;
      return this.auth.hasPermission(m.id === 'nextvoice' || m.id === 'nextvoiceresponse' ? undefined : m.permission || `${m.id}.view`) && (allowed ? allowed.has(m.id) : true);
    }).length;
  }

  readonly activeCount = computed(
    () => this.modules().filter((m) => m.maturity !== 'planned').length
  );

  readonly plannedCount = computed(
    () => this.modules().filter((m) => m.maturity === 'planned').length
  );

  readonly pinnedModules = computed(() => {
    const ids = new Set(this.pinnedIds());
    const visibleIds = new Set(this.navModules().map((m) => m.id));
    return this.modules().filter((m) => ids.has(m.id) && visibleIds.has(m.id));
  });

  readonly supportModule = computed(
    () => this.navModules().find((m) => m.id === 'nextsupport') ?? null
  );

  readonly groupedNavSections = computed(() => {
    const groups = new Map<string, { key: string; label: string; items: NextLifeModuleItem[] }>();
    const order = [
      'nav.section.identity',
      'nav.section.participation',
      'nav.section.operations',
      'nav.section.developer',
      'nav.section.analysis',
      'nav.section.governance'
    ];

    for (const m of this.navModules()) {
      if (TOP_PORTAL_MODULE_IDS.has(m.id)) continue;
      const key = m.sectionKey;
      if (!groups.has(key)) {
        groups.set(key, { key, label: m.sectionLabel, items: [] });
      }
      groups.get(key)!.items.push(m);
    }

    return Array.from(groups.values())
      .map((g) => ({
        ...g,
        items: [...g.items].sort((a, b) => a.name.localeCompare(b.name))
      }))
      .sort((a, b) => {
        const ia = order.indexOf(a.key);
        const ib = order.indexOf(b.key);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
  });

  constructor() {
    void this.loadCatalog();
    void this.loadRuntimeConfig();

    effect(() => {
      if (this.pollTimer) {
        clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
      if (this.autoPoll()) {
        this.pollTimer = setInterval(() => this.refreshRegistry(), 10000);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.pollTimer) clearInterval(this.pollTimer);
  }

  async loadRuntimeConfig(): Promise<void> {
    try {
      const rt = await firstValueFrom(
        this.http.get<RawRuntimeConfig>('assets/runtime-config.json')
      );
      if (rt.features && typeof rt.features.globalSearch === 'boolean') {
        this.globalSearchEnabled.set(rt.features.globalSearch);
      }
      if (rt.auth?.realm) this.auth.realm.set(rt.auth.realm);
      if (rt.auth?.clientId) this.auth.clientId.set(rt.auth.clientId);
      if (rt.serviceLinks) {
        const mapped: NativeServiceLink[] = Object.entries(rt.serviceLinks).map(([id, url]) => ({
          id,
          label: this.serviceLinkLabel(id),
          url,
          category: this.serviceLinkCategory(id)
        }));
        if (mapped.length > 0) this.serviceLinks.set(mapped);
      }
    } catch {
      // Retain built-in defaults
    }
  }

  async loadCatalog(): Promise<void> {
    try {
      const raw = await firstValueFrom(
        this.http.get<RawCatalog>('assets/module-catalog.json', { headers: { 'Cache-Control': 'no-cache' } })
      );
      this.institution.set(raw.institution || 'harran.edu.tr');
      if (raw.routing?.portalBaseUrl) {
        this.portalBaseUrl.set(raw.routing.portalBaseUrl);
      }
      if (raw.routing?.identityIssuer) {
        this.identityIssuer.set(raw.routing.identityIssuer);
      }

      const items: NextLifeModuleItem[] = raw.modules
        .filter((m) => m.module !== 'NextLife')
        .map((m) => {
          const id = (m.navigation?.id || m.module).toLowerCase();
          const maturity = this.mapMaturity(m.status, id);
          const rawSection =
            (['nextdeveloper', 'nextcode', 'nextroadmap'].includes(id) ? 'Geliştirici' : undefined) ||
            m.navigation?.section ||
            FALLBACK_MODULE_SECTIONS[id] ||
            'Analiz ve Sistem';
          const sectionKey = SECTION_MAP[rawSection] || 'nav.section.analysis';
          const icon =
            m.navigation?.icon || FALLBACK_MODULE_ICONS[id] || this.deriveIcon(m.module);

          return {
            id,
            name: m.navigation?.label || m.module,
            route: `/${id}`,
            sectionKey,
            sectionLabel: rawSection,
            icon,
            descKey: TRANSLATED_DESC_IDS.has(id)
              ? `mod.desc.${id}`
              : 'mod.desc.plannedFallback',
            description: m.navigation?.description || m.module,
            permission: m.navigation?.permission || `${id}.view`,
            rawStatus: m.status,
            maturity,
            enabledInNav: Boolean(m.navigation?.enabled),
            productPath: m.productPath,
            configurationPath: m.configurationPath,
            hasRichTemplate: RICH_TEMPLATES.has(id)
          };
        });

      this.modules.set(items);
      this.lastCheckedAt.set(this.formatTime(new Date()));
      this.loaded.set(true);
    } catch {
      this.loaded.set(true);
    }
  }

  setRoleScope(scope: RoleScopeId): void {
    this.roleScope.set(scope);
  }

  isModuleHealthy(id: string): boolean {
    return !this.offlineIds().includes(id.toLowerCase());
  }

  toggleModuleHealth(id: string): void {
    const norm = id.toLowerCase();
    this.offlineIds.update((list) =>
      list.includes(norm) ? list.filter((x) => x !== norm) : [...list, norm]
    );
    this.refreshRegistry();
  }

  setAutoPoll(enabled: boolean): void {
    this.autoPoll.set(enabled);
  }

  refreshRegistry(): void {
    this.lastCheckedAt.set(this.formatTime(new Date()));
  }

  findById(id: string): NextLifeModuleItem | undefined {
    const norm = id.toLowerCase();
    return this.modules().find((m) => m.id === norm);
  }

  pendingCount(id: string): number {
    return this.pendingCounts()[id.toLowerCase()] || 0;
  }

  decrementPending(id: string): void {
    const norm = id.toLowerCase();
    this.pendingCounts.update((counts) => {
      const current = counts[norm] || 0;
      return { ...counts, [norm]: Math.max(0, current - 1) };
    });
  }

  clearPending(id: string): void {
    const norm = id.toLowerCase();
    this.pendingCounts.update((counts) => ({ ...counts, [norm]: 0 }));
  }

  incrementPending(id: string): void {
    const norm = id.toLowerCase();
    this.pendingCounts.update((counts) => ({
      ...counts,
      [norm]: (counts[norm] || 0) + 1
    }));
  }

  isPinned(id: string): boolean {
    return this.pinnedIds().includes(id.toLowerCase());
  }

  togglePin(id: string): void {
    const norm = id.toLowerCase();
    this.pinnedIds.update((list) => {
      const next = list.includes(norm) ? list.filter((x) => x !== norm) : [...list, norm];
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
      }
      return next;
    });
  }

  private serviceLinkLabel(id: string): string {
    const labels: Record<string, string> = {
      nextidAdmin: 'NextID Keycloak Admin',
      nextdocs: 'NextDocs Native Service',
      nextstorage: 'NextStorage Object API',
      nextstorageConsole: 'NextStorage Console',
      nextmessage: 'NextMessage Native'
    };
    return labels[id] || id;
  }

  private serviceLinkCategory(id: string): string {
    if (id.includes('id')) return 'Identity';
    if (id.includes('docs')) return 'Documents';
    if (id.includes('storage')) return 'Storage';
    if (id.includes('message')) return 'Communication';
    return 'Service';
  }

  private mapMaturity(status: string, id: string): ModuleMaturity {
    if (id === 'nextdesign') return 'active-pilot';
    if (status === 'workspace-of-nextvoice') return 'workspace';
    if (status.includes('pilot')) return 'active-pilot';
    if (status.includes('prepared')) return 'prepared';
    return 'planned';
  }

  private deriveIcon(moduleName: string): string {
    const cleaned = moduleName.replace(/^Next/, '');
    return (cleaned.slice(0, 2) || moduleName.slice(0, 2)).toUpperCase();
  }

  private formatTime(d: Date): string {
    return d.toTimeString().slice(0, 8);
  }

  private readPins(): string[] {
    if (typeof localStorage === 'undefined') return DEFAULT_PINS;
    try {
      const raw = localStorage.getItem(PINNED_STORAGE_KEY);
      if (!raw) return DEFAULT_PINS;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_PINS;
    } catch {
      return DEFAULT_PINS;
    }
  }
}

