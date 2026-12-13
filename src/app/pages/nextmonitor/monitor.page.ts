import { DatePipe } from '@angular/common';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { RouterLink } from '@angular/router';
import { AiWorkspaceComponent } from '@platform/features/nextai/ai-workspace.component';
import { timeout } from 'rxjs';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { LocalMonitorPilotControl } from './local-pilot-control';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';

const copy = {
  en: {title:'Module operations', intro:'See which NextLife modules are available and which need attention.', refresh:'Refresh', storage:'Storage metrics', filter:'Find a module', available:'Available', unknown:'Not verified', status:'Status', last:'Registry checked', error:'The module registry could not be verified.', waiting:'Checking module health…', empty:'No matching modules.', controls:'Live service controls are not enabled. Missing health information does not mean a module is stopped.', open:'Open module', details:'Technical details', operations:'Service controls', start:'Start', stop:'Stop', logs:'Open NextLog', summary:'Provider and model status', usage:'Recent calls and errors', noDiagnostics:'This module has no detailed telemetry connected yet.', demo:'Test card', demoNote:'Try the switch here. This does not affect any service.', toggle:'Test switch', running:'On', stopped:'Off'},
  tr: {title:'Modül çalışma durumu', intro:'NextLife modüllerinden hangilerinin erişilebilir olduğunu ve hangilerinin kontrol gerektirdiğini görün.', refresh:'Yenile', storage:'Depolama göstergeleri', filter:'Modül ara', available:'Erişilebilir', unknown:'Doğrulanamadı', status:'Durum', last:'Son kayıt kontrolü', error:'Modül kayıt servisi doğrulanamadı.', waiting:'Modül durumu kontrol ediliyor…', empty:'Eşleşen modül yok.', controls:'Gerçek servisleri açıp kapatma henüz etkin değil. Sağlık kaydı yoksa modülün kapalı olduğu varsayılmaz.', open:'Modüle git', details:'Teknik ayrıntılar', operations:'Servis işlemleri', start:'Başlat', stop:'Durdur', logs:'NextLog’u aç', summary:'Sağlayıcı ve model durumu', usage:'Son çağrılar ve hatalar', noDiagnostics:'Bu modülün ayrıntılı telemetrisi henüz bağlı değil.', demo:'Deneme kartı', demoNote:'Anahtarı burada deneyin. Hiçbir servisin durumu değişmez.', toggle:'Deneme anahtarı', running:'Açık', stopped:'Kapalı'},
  de: {title:'Modulbetrieb', intro:'Sehen Sie, welche NextLife-Module erreichbar sind oder geprüft werden müssen.', refresh:'Aktualisieren', storage:'Speicherkennzahlen', filter:'Modul suchen', available:'Erreichbar', unknown:'Nicht verifiziert', status:'Status', last:'Letzte Registerprüfung', error:'Das Modulregister konnte nicht verifiziert werden.', waiting:'Modulstatus wird geprüft…', empty:'Keine passenden Module.', controls:'Start und Stopp sind in dieser Vorschau nicht verfügbar. Ein fehlender Statuseintrag bedeutet nicht, dass das Modul gestoppt wurde.', open:'Modul öffnen', details:'Technische Details', operations:'Dienststeuerung', start:'Starten', stop:'Stoppen', logs:'NextLog öffnen', summary:'Anbieter- und Modellstatus', usage:'Letzte Aufrufe und Fehler', noDiagnostics:'Für dieses Modul sind noch keine detaillierten Telemetriedaten verbunden.', demo:'Testkarte', demoNote:'Testen Sie den Schalter ohne Auswirkungen auf Dienste.', toggle:'Testschalter', running:'An', stopped:'Aus'},
  ar: {title:'حالة تشغيل الوحدات', intro:'اطّلع على وحدات NextLife المتاحة والتي تحتاج إلى مراجعة.', refresh:'تحديث', storage:'مؤشرات التخزين', filter:'ابحث عن وحدة', available:'متاحة', unknown:'لم تُتحقق حالتها', status:'الحالة', last:'آخر فحص للسجل', error:'تعذر التحقق من سجل الوحدات.', waiting:'جارٍ فحص حالة الوحدات…', empty:'لا توجد وحدات مطابقة.', controls:'التشغيل والإيقاف غير متاحين في هذه المعاينة. غياب سجل الحالة لا يعني إيقاف الوحدة.', open:'فتح الوحدة', details:'التفاصيل التقنية', operations:'التحكم بالخدمة', start:'تشغيل', stop:'إيقاف', logs:'فتح NextLog', summary:'حالة المزوّد والنموذج', usage:'الطلبات والأخطاء الأخيرة', noDiagnostics:'لم تُربط بيانات رصد تفصيلية بهذه الوحدة بعد.', demo:'بطاقة اختبار', demoNote:'جرّب المفتاح دون تغيير حالة أي خدمة.', toggle:'مفتاح تجريبي', running:'قيد التشغيل', stopped:'متوقفة'}
};

const pilotCopy = {
  en: {title:'Local test module A', note:'This controls only an isolated fixture. It does not modify any NextLife service.', disabled:'Test control unavailable or not authorized.', heading:'Verified test state'},
  tr: {title:'Yerel test modülü A', note:'Yalnızca yalıtılmış test hedefini değiştirir. Hiçbir NextLife servisine dokunmaz.', disabled:'Test kontrolü bağlı değil veya yetki doğrulanmadı.', heading:'Doğrulanmış test durumu'},
  de: {title:'Lokales Testmodul A', note:'Steuert nur das isolierte Testziel, keinen NextLife-Dienst.', disabled:'Teststeuerung nicht verfügbar oder nicht autorisiert.', heading:'Verifizierter Teststatus'},
  ar: {title:'وحدة الاختبار المحلية A', note:'يتحكم في هدف الاختبار المعزول فقط، ولا يغيّر أي خدمة NextLife.', disabled:'التحكم غير متاح أو غير مصرح به.', heading:'حالة الاختبار المؤكدة'}
};

const overview: Record<string, {visible:string; all:string; diagnostics:string; verify:string}> = {
  en: {visible:'Visible modules', all:'All', diagnostics:'Test tools', verify:'Check test access'},
  tr: {visible:'Görüntüleyebildiğin modüller', all:'Tümü', diagnostics:'Test araçları', verify:'Test erişimini kontrol et'},
  de: {visible:'Sichtbare Module', all:'Alle', diagnostics:'Testwerkzeuge', verify:'Testzugriff prüfen'},
  ar: {visible:'الوحدات المتاحة لك', all:'الكل', diagnostics:'أدوات الاختبار', verify:'تحقق من الوصول للاختبار'},
  es: {visible:'Módulos visibles', all:'Todos', diagnostics:'Herramientas de prueba', verify:'Comprobar acceso de prueba'},
  ku: {visible:'Modulên xuya', all:'Hemû', diagnostics:'Amûrên ceribandinê', verify:'Destûra ceribandinê kontrol bike'},
  'zh-cn': {visible:'可见模块', all:'全部', diagnostics:'测试工具', verify:'检查测试权限'},
  ja: {visible:'表示できるモジュール', all:'すべて', diagnostics:'テストツール', verify:'テスト権限を確認'}
};
type Scope = 'all' | 'available' | 'unknown';

function readRegistry(value: unknown): {ids: string[]; checkedAt: string | null} | null {
  if (!value || typeof value !== 'object') return null;
  const {modules, checkedAt} = value as {modules?: unknown; checkedAt?: unknown};
  if (!Array.isArray(modules)) return null;
  const ids: string[] = [];
  for (const item of modules) {
    if (!item || typeof item !== 'object' || typeof item.id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(item.id)) return null;
    ids.push(item.id);
  }
  return {ids, checkedAt: typeof checkedAt === 'string' && Number.isFinite(Date.parse(checkedAt)) ? checkedAt : null};
}

@Component({
  selector:'nd-monitor-page',
  standalone:true,
  imports:[DatePipe,RouterLink,AiWorkspaceComponent],
  providers:[LocalMonitorPilotControl],
  templateUrl:'./monitor.page.html',
  styleUrl:'./monitor.page.scss'
})
export class NextMonitorPage {
  readonly catalog = inject(ModuleCatalogService);
  readonly i18n = inject(I18nService);
  private readonly auth = inject(AuthSessionService);
  private readonly http = inject(HttpClient);
  private readonly destroy = inject(DestroyRef);
  readonly labels = computed(() => copy[this.i18n.legacyLanguage()] ?? copy.en);
  readonly query = signal('');
  readonly scope = signal<Scope>('all');
  readonly scopes: readonly Scope[] = ['all', 'available', 'unknown'];
  readonly overview = computed(() => overview[this.i18n.lang().toLowerCase()] ?? overview['en']);
  readonly expanded = signal<string | null>(null);
  readonly aiView = signal<'Dashboard' | 'Usage'>('Dashboard');
  readonly canViewLogs = computed(() => this.auth.hasPermission('nextlog.view'));
  readonly pilot = inject(LocalMonitorPilotControl);
  readonly pilotLabels = computed(() => pilotCopy[this.i18n.legacyLanguage()] ?? pilotCopy.en);
  readonly loading = signal(false);
  readonly error = signal(false);
  readonly checkedAt = signal<string | null>(null);
  readonly observed = signal<ReadonlySet<string>>(new Set());
  readonly canViewStorage = computed(() => this.auth.hasPermission('nextstorage.view'));
  readonly authorizedRows = computed(() => this.catalog.modules()
    .filter(m => this.auth.hasPermission(m.permission))
    .map(m => ({...m, available: this.observed().has(m.id)})));
  readonly counts = computed(() => {
    const total = this.authorizedRows().length;
    const available = this.authorizedRows().filter(row => row.available).length;
    return {total, available, unknown: total - available};
  });
  readonly rows = computed(() => {
    const query = this.query().trim().toLocaleLowerCase();
    const scope = this.scope();
    return this.authorizedRows().filter(m =>
      (scope === 'all' || m.available === (scope === 'available')) &&
      (!query || (m.name + ' ' + m.id).toLocaleLowerCase().includes(query)));
  });
  constructor() { this.refresh(); }
  toggleDetails(id: string): void {
    this.aiView.set('Dashboard');
    this.expanded.update(open => open === id ? null : id);
  }
  refresh(): void {
    if (this.loading()) return;
    this.loading.set(true);
    this.error.set(false);
    this.http.get<unknown>('/api/modules', {context: new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST, true)}).pipe(timeout(10000), takeUntilDestroyed(this.destroy)).subscribe({
      next: data => {
        const report = readRegistry(data);
        if (!report) { this.fail(); return; }
        this.observed.set(new Set(report.ids));
        this.checkedAt.set(report.checkedAt);
        this.loading.set(false);
      },
      error: () => this.fail()
    });
  }
  private fail(): void {
    this.observed.set(new Set());
    this.checkedAt.set(null);
    this.error.set(true);
    this.loading.set(false);
  }
}
