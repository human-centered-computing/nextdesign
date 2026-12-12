import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { AiWorkspaceComponent } from '@platform/features/nextai/ai-workspace.component';
import { timeout } from 'rxjs';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { InstalledMonitorControl } from './installed-monitor-control';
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

const installedCopy = {
  en:{notice:'Controls are available only for explicitly approved installed modules.', pending:'Checking with NextMonitor…', review:'Confirm this action for', apply:'Confirm action', cancel:'Cancel', working:'Applying the approved action…', success:'Requested state verified.', unavailable:'Service status or permission could not be verified. No automatic retry.', check:'Check service status'},
  tr:{notice:'İşlemler yalnızca onaylı ve kurulu modüllerde kullanılabilir.', pending:'NextMonitor doğruluyor…', review:'İşlemi şu modül için onaylayın:', apply:'İşlemi onayla', cancel:'Vazgeç', working:'Onaylanan işlem uygulanıyor…', success:'İstenen durum doğrulandı.', unavailable:'Servis durumu veya yetki doğrulanamadı. Otomatik olarak tekrar denenmez.', check:'Servis durumunu kontrol et'},
  de:{notice:'Steuerung nur für ausdrücklich freigegebene installierte Module.', pending:'NextMonitor prüft…', review:'Aktion bestätigen für', apply:'Aktion bestätigen', cancel:'Abbrechen', working:'Genehmigte Aktion wird ausgeführt…', success:'Gewünschter Zustand bestätigt.', unavailable:'Status oder Berechtigung nicht bestätigt. Kein automatischer Neuversuch.', check:'Dienststatus prüfen'},
  ar:{notice:'تتوفر الإجراءات للوحدات المثبتة والمعتمدة فقط.', pending:'يتحقق NextMonitor…', review:'أكد الإجراء للوحدة', apply:'تأكيد الإجراء', cancel:'إلغاء', working:'ينفذ الإجراء المؤكد…', success:'تم التحقق من الحالة المطلوبة.', unavailable:'لم يُتحقق من الحالة أو الصلاحية. لا توجد إعادة محاولة تلقائية.', check:'تحقق من حالة الخدمة'},
  ku:{notice:'Kontrol tenê ji bo modulên sazkirî yên pejirandî heye.',pending:'NextMonitor kontrol dike…',review:'Kiryarê erê bike ji bo',apply:'Kiryarê erê bike',cancel:'Betal bike',working:'Kiryar tê bicihanîn…',success:'Rewşa xwestî hate piştrastkirin.',unavailable:'Rewş an destûr nehate piştrastkirin. Dubarekirina xweber tune ye.',check:'Rewşa xizmetê kontrol bike'},
  es:{notice:'Solo se pueden controlar módulos instalados con autorización explícita.',pending:'Consultando NextMonitor…',review:'Confirma la acción para',apply:'Confirmar acción',cancel:'Cancelar',working:'Ejecutando la acción aprobada…',success:'Estado solicitado verificado.',unavailable:'No se verificó el estado o permiso. No habrá reintento automático.',check:'Comprobar estado del servicio'},
  'zh-CN':{notice:'仅允许控制明确获批的已安装模块。',pending:'正在通过 NextMonitor 检查…',review:'请确认此操作，模块：',apply:'确认操作',cancel:'取消',working:'正在执行已确认的操作…',success:'已验证目标状态。',unavailable:'无法验证状态或权限。不自动重试。',check:'检查服务状态'},
  ja:{notice:'明示的に承認済みのインストール済みモジュールのみ操作できます。',pending:'NextMonitor で確認中…',review:'操作対象を確認してください：',apply:'操作を確認',cancel:'キャンセル',working:'承認済み操作を実行中…',success:'要求された状態を確認しました。',unavailable:'状態または権限を確認できませんでした。自動再試行は行いません。',check:'サービスの状態を確認'}
} as const;

interface RegistrySnapshot { modules: { id: string }[]; checkedAt?: string | null }

@Component({
  selector:'nd-monitor-page',
  standalone:true,
  imports:[DatePipe,RouterLink,AiWorkspaceComponent],
  providers:[LocalMonitorPilotControl,InstalledMonitorControl],
  templateUrl:'./monitor.page.html',
  styleUrl:'./monitor.page.scss'
})
export class NextMonitorPage {
  readonly catalog = inject(ModuleCatalogService);
  readonly i18n = inject(I18nService);
  private readonly auth = inject(AuthSessionService);
  private readonly http = inject(HttpClient);
  private readonly destroy = inject(DestroyRef);
  readonly labels = computed(() => copy[this.i18n.lang()] ?? copy.en);
  readonly query = signal('');
  readonly expanded = signal<string | null>(null);
  readonly aiView = signal<'Dashboard' | 'Usage'>('Dashboard');
  readonly canViewLogs = computed(() => this.auth.hasPermission('nextlog.view'));
  readonly pilot = inject(LocalMonitorPilotControl);
  readonly installed = inject(InstalledMonitorControl);
  readonly installedLabels = computed(() => installedCopy[this.i18n.lang() as keyof typeof installedCopy] ?? installedCopy.en);
  readonly pilotLabels = computed(() => pilotCopy[this.i18n.lang()] ?? pilotCopy.en);
  readonly loading = signal(false);
  readonly error = signal(false);
  readonly checkedAt = signal<string | null>(null);
  readonly observed = signal<ReadonlySet<string>>(new Set());
  readonly canViewStorage = computed(() => this.auth.hasPermission('nextstorage.view'));
  readonly rows = computed(() => {
    const query = this.query().trim().toLocaleLowerCase();
    const modules = this.catalog.modules().filter(m => this.auth.hasPermission(m.permission));
    return modules
      .filter(m => !query || (m.name + ' ' + m.id).toLocaleLowerCase().includes(query))
      .map(m => ({...m, available: this.observed().has(m.id)}));
  });
  constructor() { this.refresh(); }
  toggleDetails(id: string): void {
    this.aiView.set('Dashboard');
    const open = this.expanded() === id ? null : id;
    this.expanded.set(open);
    this.installed.select(open && this.rows().some(row => row.id === open) ? open : null);
  }
  refresh(): void {
    this.pilot.refresh();
    if (this.loading()) return;
    this.loading.set(true);
    this.error.set(false);
    this.http.get<RegistrySnapshot>('/api/modules').pipe(timeout(10000), takeUntilDestroyed(this.destroy)).subscribe({
      next: data => {
        if (!Array.isArray(data.modules)) { this.fail(); return; }
        this.observed.set(new Set(data.modules.map(m => m.id)));
        this.checkedAt.set(data.checkedAt && Number.isFinite(Date.parse(data.checkedAt)) ? data.checkedAt : null);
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
