import { ChangeDetectionStrategy, Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { searchKey } from '../../nextdesign/services/search-normalization';
import { NextAiApiTestComponent } from './nextai-api-test.component';
import { NextShieldSyntheticComponent } from '../nextshield/nextshield-synthetic.component';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { ApiOperation, NEXTAPI_CATALOG } from './nextapi.catalog';
import { LOCAL_NEXTAPI_RECORDS } from './nextapi.records';

export const NEXT_API_LOCAL_PROBES = {
  providers: '/api/nextai/gateway/v1/providers',
  aiHealth: '/api/nextai/health',
  shieldHealth: '/api/nextshield/health',
} as const;
type Probe = keyof typeof NEXT_API_LOCAL_PROBES;
export function allowNextApiHost(host: string): boolean { return host === 'nextlife.localhost'; }
export function publicSampleText(value: string): string | null {
  const trimmed = value.trim();
  return trimmed && trimmed.length <= 500 ? trimmed : null;
}
async function checkFixedPath(path: string, request: typeof fetch) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2000);
  try {
    const response = await request(path, {
      method: 'GET', credentials: 'omit', redirect: 'manual', cache: 'no-store',
      referrerPolicy: 'no-referrer', signal: controller.signal, headers: {Accept: 'application/json'}
    });
    if (response.body) void response.body.cancel().catch(() => {});
    const status = response.status || null;
    const contentType = response.headers?.get('content-type')?.split(';',1)[0]?.toLowerCase() ?? '';
    const healthy = /(?:\/health|\/status|\/\.well-known\/openid-configuration)$/.test(path) && status === 200 &&
      (contentType === 'application/json' || contentType.endsWith('+json') || contentType === 'text/plain');
    return {path, status, healthy, outcome: status === 401 || status === 403 ? 'auth'
      : status === 502 || status === 503 || status === 504 ? 'unavailable'
      : status === null || status >= 300 && status <= 399 ? 'redirect' : 'response'} as const;
  } catch {
    return {path, status: null, healthy: false, outcome: 'noResponse'} as const;
  } finally {
    clearTimeout(timer);
  }
}

export async function readNextApiProbe(key: Probe, request: typeof fetch = fetch) {
  const path = NEXT_API_LOCAL_PROBES[key];
  if (typeof path !== 'string' || !Object.hasOwn(NEXT_API_LOCAL_PROBES, key)) throw new Error('unapproved route');
  return checkFixedPath(path, request);
}

const routeChecks = new Map(NEXTAPI_CATALOG.flatMap(module => module.operations)
  .filter(op => op.mode === 'route-check' && op.method === 'GET' && /^\/(?:api|id)\/[A-Za-z0-9._/-]+$/.test(op.path))
  .map(op => [op.id, op.path]));

export async function checkCatalogApi(id: string, request: typeof fetch = fetch) {
  const path = routeChecks.get(id);
  if (!path) throw new Error('unapproved route');
  return checkFixedPath(path, request);
}

@Component({
  standalone: true, imports: [JsonPipe, RouterLink, NextShieldSyntheticComponent, NextAiApiTestComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nextapi.page.html', styleUrl: './nextapi.page.css'
})
export class NextApiPage {
  private readonly i18n = inject(I18nService);
  readonly tr = computed(() => this.i18n.lang() === 'tr');
  readonly records = LOCAL_NEXTAPI_RECORDS;
  readonly catalog = NEXTAPI_CATALOG;
  readonly routeParams = toSignal(inject(ActivatedRoute).paramMap);
  readonly selectedModule = computed(() => this.catalog.find(m => m.id === this.routeParams()?.get('module')));
  readonly sourceDocs = computed(() => {
    const name = this.selectedModule()?.name;
    const doc = name === 'NextAI' ? 'nextai' : name === 'NextShield' ? 'nextshield' : 'catalog';
    return 'https://github.com/human-centered-computing/nextapi/blob/main/docs/' + doc + '.md';
  });
  readonly healthOperation = computed(() => this.selectedModule()?.operations.find(op => op.mode === 'route-check' && op.path.endsWith('/health')));
  readonly indexChecking = signal(false);
  readonly verifiedResults = signal<Record<string, Awaited<ReturnType<typeof checkCatalogApi>>>>({});
  readonly indexGroups = computed(() => {
    const all = this.visibleCatalog();
    const visible = all.filter(m => !m.internal);
    return [
      {id:'online', modules:visible.filter(m => this.moduleAvailability(m.name) === 'online')},
      {id:'offline', modules:visible.filter(m => this.moduleAvailability(m.name) === 'offline')},
      {id:'unknown', modules:visible.filter(m => this.moduleAvailability(m.name) === 'unknown')},
      {id:'internal', modules:all.filter(m => m.internal)}
    ];
  });
  constructor() {
    effect(() => {
      const health = this.healthOperation();
      const index = !this.selectedModule();
      if (health) untracked(() => void this.checkOperation(health.id));
      else if (index) untracked(() => void this.checkIndex());
    });
  }
  private availabilityOperation(name: string) {
    const operations = this.catalog.find(m => m.name === name)?.operations ?? [];
    return operations.find(op => op.mode === 'route-check' && /(?:\/health|\/status|\/\.well-known\/openid-configuration)$/.test(op.path));
  }
  moduleAvailability(name: string): 'online' | 'offline' | 'unknown' {
    const operation = this.availabilityOperation(name);
    const state = operation && (this.verifiedResults()[operation.id] || this.apiResults()[operation.id]);
    if (state && state.healthy) return 'online';
    if (state && state.outcome === 'unavailable') return 'offline';
    return 'unknown';
  }
  async checkIndex() {
    if (!allowNextApiHost(window.location.hostname) || this.indexChecking()) return;
    this.indexChecking.set(true);
    try {
      const operations = this.catalog.map(m => this.availabilityOperation(m.name)).filter(op => !!op);
      const verified = await Promise.all(operations.map(async op => [op.id, await checkCatalogApi(op.id)] as const));
      this.verifiedResults.set(Object.fromEntries(verified));
    } finally { this.indexChecking.set(false); }
  }
  portalOperations(m: typeof NEXTAPI_CATALOG[number]) {return m.operations.filter(op=>op.mode!=='isolated-java');}
  sanitizeOperations(module: typeof NEXTAPI_CATALOG[number]) {
    return module.operations.filter(op => op.mode === 'isolated-java' && op.path === '/v1/sanitize');
  }
  readonly publicModuleCount = this.catalog.filter(m => !m.internal).length;
  readonly internalServiceCount = this.catalog.filter(m => m.internal).length;
  readonly operationCount = NEXTAPI_CATALOG.reduce((n, m) => n + m.operations.length, 0);
  readonly drafts = signal<Record<string, string>>({});
  readonly apiResults = signal<Record<string, Awaited<ReturnType<typeof checkCatalogApi>>>>({});
  readonly checkInProgress = signal<string | null>(null);
  readonly query = signal('');
  readonly visibleCatalog = computed(() => {
    const selected = this.selectedModule();
    if (selected) return [selected];
    const search = searchKey(this.query());
    return this.catalog.filter(m => !search || searchKey(m.name).includes(search)
      || m.operations.some(op => searchKey(op.path).includes(search)));
  });
  sampleFor(operation: ApiOperation) {
    return this.drafts()[operation.id] ?? JSON.stringify(operation.sample, null, 2);
  }
  editOperation(id: string, value: string) {
    this.drafts.update(old => ({...old, [id]: value.slice(0, 2000)}));
  }
  resetOperation(id: string) {
    this.drafts.update(old => {
      const next = {...old};
      delete next[id];
      return next;
    });
  }
  async checkOperation(id: string) {
    if (!allowNextApiHost(window.location.hostname) || this.checkInProgress() || !routeChecks.has(id)) return;
    this.checkInProgress.set(id);
    try {
      const result = await checkCatalogApi(id);
      this.apiResults.update(old => ({...old, [id]: result}));
    } finally {
      this.checkInProgress.set(null);
    }
  }
  readonly sample = signal('7 + 5 sonucunu rakam olarak yaz');
  readonly sampleChecked = signal(false);
  readonly samplePreview = computed(() => {
    const text = publicSampleText(this.sample());
    if (!text) return '';
    return JSON.stringify({module:'NextAI', purpose:'Synthetic API example',
      dataClassification:'PUBLIC', text, maxOutputTokens:16}, null, 2);
  });
  readonly loading = signal(false);
  readonly result = signal<Awaited<ReturnType<typeof readNextApiProbe>> | null>(null);

  updateSample(text: string) { this.sample.set(text); this.sampleChecked.set(false); }
  async probe(key: Probe) {
    if (!allowNextApiHost(window.location.hostname) || this.loading()) return;
    this.loading.set(true);
    try { this.result.set(await readNextApiProbe(key)); } finally { this.loading.set(false); }
  }
  note(outcome: string): string {
    const messages: Record<string, [string,string]> = {
      auth:['Kimlik veya yetki gerekiyor; işlev sınanmadı.','Authentication or permission required; operation not tested.'],
      unavailable:['Yerel yol kullanılamıyor.','The local route is unavailable.'],
      redirect:['Yönlendirme izlenmedi.','Redirect was not followed.'],
      response:['HTTP yanıtı görüldü; işlev sınanmadı.','HTTP response observed; operation not tested.'],
      noResponse:['Yerel yanıt alınamadı.','No local response received.'],
      DOCKER_ONLY:['Yalnız Docker durumu','Docker state only'],
      AUTH_REQUIRED:['Kimlik gerekli','Authentication required'],
      UNAVAILABLE:['Yerel yol kullanılamıyor','Local route unavailable'],
      HTTP_JSON_RESPONSE_ONLY:['JSON yanıtı; işlev sınanmadı','JSON response; operation not tested'],
      NO_HTTP_RESPONSE:['Yanıt yok','No response'],
      OTHER_HTTP_METADATA:['Diğer HTTP yanıtı','Other HTTP response'],
      running:['Çalışıyor','Running'],
      stopped:['Durmuş','Stopped'],
      'not-installed':['Bu profilde kurulu değil','Not installed in this profile'],
      unknown:['Bilinmiyor','Unknown']
    };
    return messages[outcome]?.[this.tr() ? 0 : 1] ?? '—';
  }
}
