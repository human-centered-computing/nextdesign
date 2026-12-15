import type { NdLang } from '../../nextdesign/services/i18n.service';

type HomeCopy = readonly [string, string, string, string, string, string, string, string, string, string];
export const HOME_WORKSPACE_COPY: Record<NdLang | 'ku' | 'es' | 'ja' | 'zh-CN', HomeCopy> = {
  tr: ['Bugün ne yapmak istersin?', 'Gelen kutunu aç, sabitlediğin araçlara dön veya kullanabildiğin modülleri keşfet.', 'Araçlarımı keşfet', 'Bildirimlerimi aç', 'Operasyon durumu', 'Canlı özet doğrulanamadı', 'Bu hesap için doğrulanmış operasyon özeti yok.', 'Modül veya servis ara', 'Bu görünüm servisleri açıp kapatmaz. Gerekirse yetkili olduğun modülü doğrudan aç.', 'Aramana uygun sonuç bulunamadı.'],
  en: ['What would you like to do today?', 'Open your inbox, return to a pinned tool, or explore the modules available to you.', 'Explore my tools', 'Open my notifications', 'Operations status', 'Live summary not verified', 'No verified operations summary for this account.', 'Search modules or services', 'This view does not start or stop services. Open a module you can access when needed.', 'No results match your search.'],
  de: ['Was möchtest du heute tun?', 'Öffne deinen Posteingang, nutze angeheftete Werkzeuge oder entdecke verfügbare Module.', 'Meine Werkzeuge entdecken', 'Meine Benachrichtigungen öffnen', 'Betriebsstatus', 'Live-Übersicht nicht bestätigt', 'Für dieses Konto liegt keine bestätigte Betriebsübersicht vor.', 'Module oder Dienste suchen', 'Diese Ansicht startet oder stoppt keine Dienste. Öffne bei Bedarf ein verfügbares Modul.', 'Keine passenden Ergebnisse.'],
  ar: ['ماذا تود أن تفعل اليوم؟', 'افتح صندوق الوارد أو عُد إلى أداة مثبتة أو استكشف الوحدات المتاحة لك.', 'استكشف أدواتي', 'افتح إشعاراتي', 'حالة التشغيل', 'لم تُتحقق حالة الملخص المباشر', 'لا يوجد ملخص تشغيل مؤكد لهذا الحساب.', 'ابحث عن وحدة أو خدمة', 'لا تبدأ هذه الواجهة الخدمات ولا توقفها. افتح وحدة متاحة عند الحاجة.', 'لا توجد نتائج مطابقة.'],
  ku: ['Tu îro dixwazî çi bikî?', 'Qutiya peyaman veke, vegere amûra sabîtkirî an modulên berdest bibîne.', 'Amûrên min bibîne', 'Agahdariyên min veke', 'Rewşa xebatê', 'Kurtenivîsa zindî nehat piştrastkirin', 'Ji bo vê hesabê kurtenivîseke piştrastkirî tune ye.', 'Li modul an xizmetekê bigere', 'Ev dîmen servîsan venake û ranawestîne. Heke pêwîst be, modula berdest veke.', 'Encama lêgerînê tune ye.'],
  es: ['¿Qué te gustaría hacer hoy?', 'Abre tu bandeja, vuelve a una herramienta fijada o explora los módulos disponibles.', 'Explorar mis herramientas', 'Abrir mis notificaciones', 'Estado operativo', 'Resumen en directo sin verificar', 'No hay un resumen operativo verificado para esta cuenta.', 'Buscar módulos o servicios', 'Esta vista no inicia ni detiene servicios. Abre un módulo al que tengas acceso cuando lo necesites.', 'No hay resultados que coincidan.'],
  ja: ['今日は何をしますか？', '受信箱を開く、固定したツールに戻る、利用可能なモジュールを探す。', 'ツールを探す', '通知を開く', '稼働状況', '最新の概要を確認できませんでした', 'このアカウントで確認済みの稼働概要はありません。', 'モジュールやサービスを検索', 'この画面からサービスの起動や停止はできません。必要に応じて利用可能なモジュールを開いてください。', '一致する結果はありません。'],
  'zh-CN': ['今天想做什么？', '打开收件箱、返回已固定的工具，或探索向你开放的模块。', '探索我的工具', '打开我的通知', '运行状态', '实时摘要未经验证', '此账户没有已验证的运行摘要。', '搜索模块或服务', '此页面不会启动或停止服务。如有需要，请打开你有权访问的模块。', '没有匹配的结果。'],
};

type OperationCopy = readonly [string, string, string, string, string, string];
export const WORKSPACE_OPERATION_COPY: Record<keyof typeof HOME_WORKSPACE_COPY, OperationCopy> = {
  tr: ['İşlem bekleyenler', 'Okunmamış, işlem gerektiren bildirim yok.', 'Gelen kutusu kontrol ediliyor…', 'İşlem bekleyen bildirimler alınamadı.', 'Tekrar dene', 'Tümünü gör'],
  en: ['Needs action', 'No unread notifications require action.', 'Checking your inbox…', 'Could not load action notifications.', 'Try again', 'View all'],
  de: ['Handlungsbedarf', 'Keine ungelesenen Benachrichtigungen erfordern eine Aktion.', 'Posteingang wird geprüft…', 'Benachrichtigungen mit Handlungsbedarf konnten nicht geladen werden.', 'Erneut versuchen', 'Alle anzeigen'],
  ar: ['يتطلب إجراءً', 'لا توجد إشعارات غير مقروءة تتطلب إجراءً.', 'جارٍ فحص صندوق الوارد…', 'تعذر تحميل الإشعارات التي تتطلب إجراءً.', 'أعد المحاولة', 'عرض الكل'],
  ku: ['Çalakî pêwîst e', 'Agahdariya nexwendî ya ku çalakî dixwaze tune ye.', 'Qutiya peyaman tê kontrolkirin…', 'Agahdariyên ku çalakî dixwazin nehatin barkirin.', 'Dîsa biceribîne', 'Hemûyan bibîne'],
  es: ['Requiere acción', 'No hay notificaciones sin leer que requieran acción.', 'Consultando tu bandeja…', 'No se pudieron cargar las notificaciones que requieren acción.', 'Volver a intentar', 'Ver todas'],
  ja: ['対応が必要', '対応が必要な未読通知はありません。', '受信箱を確認しています…', '対応が必要な通知を読み込めませんでした。', '再試行', 'すべて表示'],
  'zh-CN': ['待处理', '没有需要处理的未读通知。', '正在检查收件箱…', '无法加载需要处理的通知。', '重试', '查看全部'],
};

export const WORKSPACE_HEALTH_UNKNOWN: Record<keyof typeof HOME_WORKSPACE_COPY, string> = {
  tr: 'Durum doğrulanamadı', en: 'Status not verified', de: 'Status nicht bestätigt', ar: 'الحالة غير مؤكدة',
  ku: 'Rewş nehat piştrastkirin', es: 'Estado sin verificar', ja: '状態を確認できません', 'zh-CN': '状态未核实',
};

export const WORKSPACE_FOLLOW_COPY: Record<keyof typeof HOME_WORKSPACE_COPY, OperationCopy> = {
  tr: ['Takip ettiklerin','Geri bildirimlerim','Takip için erişilebilir kayıt kaynağı yok.','Takip kayıtları alınamadı.','Geri bildirimlerin yükleniyor…','Henüz takip edilecek bir geri bildirimin yok.'],
  en: ['Following','My feedback','No tracking sources are available to you.','Your tracked records could not be loaded.','Loading your feedback…','You have no feedback to track yet.'],
  de: ['In Beobachtung','Meine Rückmeldungen','Keine verfügbaren Quellen für die Nachverfolgung.','Deine Vorgänge konnten nicht geladen werden.','Deine Rückmeldungen werden geladen…','Du hast noch keine Rückmeldungen.'],
  ar: ['ما تتابعه','ملاحظاتي','لا توجد مصادر متابعة متاحة لك.','تعذر تحميل سجلات المتابعة.','جارٍ تحميل ملاحظاتك…','لا توجد ملاحظات لمتابعتها بعد.'],
  ku: ['Şopandina te','Nêrînên min','Çavkaniya şopandinê ya berdest tune ye.','Tomarên şopandinê nehatin barkirin.','Nêrînên te tên barkirin…','Hîn nêrîna te ya ji bo şopandinê tune ye.'],
  es: ['En seguimiento','Mis comentarios','No tienes fuentes de seguimiento disponibles.','No se pudieron cargar tus registros.','Cargando tus comentarios…','Aún no tienes comentarios que seguir.'],
  ja: ['フォロー中','自分のフィードバック','利用できる追跡元がありません。','追跡中の記録を読み込めませんでした。','フィードバックを読み込んでいます…','追跡できるフィードバックはまだありません。'],
  'zh-CN': ['跟进中','我的反馈','没有可用的跟进来源。','无法加载跟进记录。','正在加载你的反馈…','尚无可跟进的反馈。'],
};

export const WORKSPACE_HEALTH_OFFLINE: Record<keyof typeof HOME_WORKSPACE_COPY, string> = {
  tr: 'Çevrimdışı', en: 'Offline', de: 'Offline', ar: 'غير متصل',
  ku: 'Negirêdayî', es: 'Sin conexión', ja: 'オフライン', 'zh-CN': '离线',
};
