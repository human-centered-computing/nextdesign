import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { ApiOperation, NEXTAPI_CATALOG } from './nextapi.catalog';

export const NEXTAPI_PROBE_PATHS = [
  '/api/nextai/gateway/v1/providers', '/api/nextai/health', '/api/nextshield/health'
] as const;
export function isProbeAllowed(host: string, path: string): boolean {
  return host === 'nextlife.localhost' && (NEXTAPI_PROBE_PATHS as readonly string[]).includes(path);
}
export async function probeNextApi(host: string, path: string, request: typeof fetch = fetch): Promise<number | null> {
  if (!isProbeAllowed(host, path)) throw new Error('NextAPI: unsupported route');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2000);
  try {
    const response = await request(path, {
      method: 'GET', credentials: 'omit', cache: 'no-store', redirect: 'manual',
      referrerPolicy: 'no-referrer', signal: controller.signal, headers: { Accept: 'application/json' }
    });
    if (response.body) void response.body.cancel().catch(() => {});
    return response.status || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

@Component({
 selector: 'nd-nextapi', standalone: true, imports: [RouterLink], changeDetection: ChangeDetectionStrategy.OnPush,
 templateUrl: './nextapi.page.html', styleUrl: './nextapi.page.css'
})
export class NextApiPage {
 private readonly i18n = inject(I18nService);
 readonly tr = computed(() => this.i18n.lang() === 'tr');
 readonly selectedId = computed(() => this.routeParams()?.get('module'));
 private readonly routeParams = toSignal(inject(ActivatedRoute).paramMap);
 readonly selected = computed(() => NEXTAPI_CATALOG.find(m => m.name.toLowerCase() === this.selectedId()));
 readonly query = signal('');
 readonly visible = computed(() => {
   const q = this.query().trim().toLocaleLowerCase('en');
   return NEXTAPI_CATALOG.filter(m => m.name.toLowerCase().includes(q) || m.operations.some(o => o.path.toLowerCase().includes(q)));
 });
 readonly edits = signal<Record<string, string>>({});
 readonly results = signal<Record<string, number | null>>({});
 readonly pending = signal<string | null>(null);
 readonly validation = signal<Record<string, boolean>>({});
 readonly host = window.location.hostname;
 sample(op: ApiOperation) { return this.edits()[op.id] ?? JSON.stringify(op.sample, null, 2); }
 edit(id: string, text: string) {
   this.edits.update(old => ({ ...old, [id]: text.slice(0,4000) }));
   this.validation.update(old => Object.fromEntries(Object.entries(old).filter(([key]) => key !== id)));
 }
 validate(op: ApiOperation) {
   let valid = false;
   try {
     const data = JSON.parse(this.sample(op));
     valid = !!data && typeof data === 'object' && !Array.isArray(data);
   } catch { /* Invalid JSON stays local. */ }
   this.validation.update(old => ({ ...old, [op.id]: valid }));
 }
 canProbe(op: ApiOperation) { return op.method === 'GET' && isProbeAllowed(this.host, op.path); }
 async check(op: ApiOperation) {
   if (!this.canProbe(op) || this.pending()) return;
   this.pending.set(op.id);
   try {
     const status = await probeNextApi(this.host, op.path);
     this.results.update(old => ({ ...old, [op.id]: status }));
   } finally { this.pending.set(null); }
 }
 status(id: string) {
   const state = this.results()[id];
   if (state === undefined) return this.tr() ? 'Kontrol edilmedi' : 'Not checked';
   if (state === null) return this.tr() ? 'Yerel HTTP yanıtı yok' : 'No local HTTP response';
   if (state === 401 || state === 403) return 'HTTP ' + state + (this.tr() ? ' · Kimlik veya yetki gerekli' : ' · Authentication or permission required');
   if ([502,503,504].includes(state)) return 'HTTP ' + state + (this.tr() ? ' · Kullanılamıyor' : ' · Unavailable');
   return 'HTTP ' + state + (this.tr() ? ' · Yanıt alındı; işlev sınanmadı' : ' · Response observed; operation not tested');
 }
}
