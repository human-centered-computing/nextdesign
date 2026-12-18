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

export const WORKSPACE_TODAY_COPY: Record<keyof typeof HOME_WORKSPACE_COPY, OperationCopy> = {
  tr: ['Bugünkü durum','Şu an doğrulanmış servis sağlık bilgisi yok.','Son kontrolde erişilemeyenler:','Son kontrolde doğrulanan servisler çevrimiçi.','Son sağlık kontrolü:','Ara'],
  en: ["Today's status",'No service health information is verified right now.','Unavailable at the last check:','Services verified at the last check are online.','Last health check:','Search'],
  de: ['Heutiger Status','Derzeit liegt kein bestätigter Dienststatus vor.','Bei der letzten Prüfung nicht erreichbar:','Die zuletzt bestätigten Dienste sind online.','Letzte Prüfung:','Suchen'],
  ar: ['حالة اليوم','لا تتوفر الآن معلومات مؤكدة عن حالة الخدمات.','تعذر الوصول عند آخر فحص:','الخدمات التي تم التحقق منها متصلة.','آخر فحص:','بحث'],
  ku: ['Rewşa îroyîn','Niha agahdariya piştrastkirî tune ye.','Di kontrola dawî de ne berdest bûn:','Xizmetên piştrastkirî girêdayî ne.','Kontrola dawî:','Lêgerîn'],
  es: ['Estado de hoy','No hay información de servicio verificada en este momento.','No disponibles en la última comprobación:','Los servicios verificados están en línea.','Última comprobación:','Buscar'],
  ja: ['今日の状況','現在、確認できたサービスの状態はありません。','最終確認時に利用不可：','最終確認で確認済みのサービスはオンラインです。','最終確認：','検索'],
  'zh-CN': ['今日状态','目前没有已核实的服务状态。','上次检查时无法访问：','上次检查确认的服务均在线。','上次检查：','搜索'],
};

type DailyLines = readonly [string,string,string,string,string];
export const WORKSPACE_DAILY_LINES: Record<keyof typeof HOME_WORKSPACE_COPY, DailyLines> = {
  tr: ['Yoğun bir gün: {n} bildirim işlemini bekliyor.','Takip ettiğin {n} geri bildirim yanıtını bekliyor.','İşlem gerektiren {n} bildirimin var.','Son {n} geri bildirimin takip bölümünde.','Takip ettiğin {n} geri bildirim ilgili birime yönlendirildi.'],
  en: ['A busy day: {n} notifications need action.','{n} feedback records you follow need your response.','{n} notifications need action.','Your latest {n} feedback records are under Following.','{n} feedback records you follow have been assigned to a team.'],
  de: ['Viel zu tun: {n} Benachrichtigungen erfordern eine Aktion.','{n} verfolgte Rückmeldungen warten auf deine Antwort.','{n} Benachrichtigungen erfordern eine Aktion.','Deine letzten {n} Rückmeldungen findest du unter „In Beobachtung“.','{n} verfolgte Rückmeldungen wurden einem Team zugewiesen.'],
  ar: ['يوم حافل: {n} من الإشعارات تتطلب إجراءً.','{n} من الملاحظات التي تتابعها تنتظر ردك.','{n} من الإشعارات تتطلب إجراءً.','آخر {n} من ملاحظاتك في قسم المتابعة.','أُحيلت {n} من الملاحظات التي تتابعها إلى الفريق المعني.'],
  ku: ['Rojeke mijûl: {n} agahdarî çalakiyê dixwazin.','{n} nêrîn bersiva te li bendê ne.','{n} agahdarî çalakiyê dixwazin.','{n} nêrînên te yên dawî di şopandinê de ne.','{n} ji nêrînên ku dişopînî ji bo tîma têkildar hatin şandin.'],
  es: ['Un día intenso: {n} notificaciones requieren acción.','{n} registros de comentarios que sigues esperan tu respuesta.','{n} notificaciones requieren acción.','Tus últimos {n} comentarios están en seguimiento.','Se han asignado a un equipo {n} comentarios que sigues.'],
  ja: ['対応が必要な通知が {n} 件あります。','フォロー中のフィードバック {n} 件が返答を待っています。','対応が必要な通知があります（{n} 件）。','最近のフィードバック {n} 件はフォロー中にあります。','フォロー中のフィードバック {n} 件が担当部署に割り当てられました。'],
  'zh-CN': ['今天较忙：有 {n} 条通知待处理。','你跟进的 {n} 条反馈等待回复。','有 {n} 条通知需要处理。','最近的 {n} 条反馈可在跟进中查看。','你跟进的 {n} 条反馈已分配给相关团队。'],
};

type ConsoleCopy = readonly [string,string,string,string,string,string,string,string,string,string];
export const WORKSPACE_CONSOLE_COPY: Record<keyof typeof HOME_WORKSPACE_COPY, ConsoleCopy> = {
  tr: ['Modüller, servis sağlığı ve kurumsal servisler','Mesajlar','Kapat','Kurum içi mesajlaşma henüz bu çalışma alanına bağlı değil.','Bugünkü işine modül dizininden başla.','Kişisel çalışma alanı','Doğrulanan servisler çalışıyor. Sıradaki işin için bir modül aç.','Diğer','Şu anda {modules} modüllerine erişilemiyor.','Alanı tasarla'],
  en: ['Modules, service health and institutional services','Messages','Close','Internal messaging is not connected to this workspace yet.','Start today’s work from the module directory.','Personal workspace','Verified services are online. Open a module for your next task.','Other','These modules are currently unavailable: {modules}.','Design workspace'],
  de: ['Module, Dienststatus und institutionelle Dienste','Nachrichten','Schließen','Interne Nachrichten sind noch nicht mit diesem Arbeitsbereich verbunden.','Starte deine Arbeit im Modulverzeichnis.','Persönlicher Arbeitsbereich','Die geprüften Dienste sind online. Öffne ein Modul für deine nächste Aufgabe.','Sonstiges','Diese Module sind derzeit nicht erreichbar: {modules}.','Arbeitsbereich gestalten'],
  ar: ['الوحدات وحالة الخدمات والخدمات المؤسسية','الرسائل','إغلاق','المراسلة الداخلية غير متصلة بمساحة العمل هذه بعد.','ابدأ عمل اليوم من دليل الوحدات.','مساحة العمل الشخصية','الخدمات التي تم التحقق منها متصلة. افتح وحدة لمهمتك التالية.','أخرى','يتعذر الوصول حاليًا إلى هذه الوحدات: {modules}.','صمّم مساحة العمل'],
  ku: ['Modul, rewşa xizmetan û xizmetên sazî','Peyam','Bigire','Peyamên navxweyî hîn bi vê qada xebatê ve nehatine girêdan.','Ji pelrêça modulan dest bi xebata îroyîn bike.','Qada xebata kesane','Xizmetên piştrastkirî girêdayî ne. Ji bo karê xwe modulê vekin.','Yên din','Niha ev modul ne berdest in: {modules}.','Qada xebatê sêwirîne'],
  es: ['Módulos, estado de servicios y servicios institucionales','Mensajes','Cerrar','La mensajería interna aún no está conectada a este espacio.','Empieza el trabajo de hoy en el directorio de módulos.','Espacio personal','Los servicios verificados están activos. Abre un módulo para tu siguiente tarea.','Otros','Estos módulos no están disponibles en este momento: {modules}.','Diseñar espacio'],
  ja: ['モジュール、サービス稼働状況、組織サービス','メッセージ','閉じる','社内メッセージはこのワークスペースにまだ接続されていません。','モジュール一覧から今日の作業を始めましょう。','個人ワークスペース','確認済みのサービスは稼働中です。次の作業のモジュールを開きましょう。','その他','現在、次のモジュールは利用できません：{modules}。','ワークスペースをデザイン'],
  'zh-CN': ['模块、服务健康状态和机构服务','消息','关闭','内部消息尚未连接到此工作区。','从模块目录开始今天的工作。','个人工作区','已核实的服务均在线。打开一个模块开始下一项工作。','其他','以下模块目前无法访问：{modules}。','设计工作区'],
};

export const WORKSPACE_LIVE_LINES = {
  en: ['You have a new notification.', 'You have {n} unread notifications.', 'An approval is waiting for you.'],
  tr: ['Yeni bir bildirimin var.', 'Okunmamış {n} bildirimin var.', 'Bir onay seni bekliyor.'],
  de: ['Du hast eine neue Benachrichtigung.', 'Du hast {n} ungelesene Benachrichtigungen.', 'Eine Freigabe wartet auf dich.'],
  ar: ['لديك إشعار جديد.', 'لديك إشعارات غير مقروءة: {n}.', 'هناك طلب موافقة بانتظارك.'],
  ku: ['Agahdariyeke nû ji te re heye.', '{n} agahdariyên te nexwendî ne.', 'Pejirandinek li benda te ye.'],
  es: ['Tienes una notificación nueva.', 'Tienes {n} notificaciones sin leer.', 'Hay una aprobación pendiente.'],
  ja: ['新しい通知があります。', '未読の通知が{n}件あります。', '承認を待っている項目があります。'],
  'zh-CN': ['你有一条新通知。', '你有 {n} 条未读通知。', '有一项申请等你审批。'],
} as const;

// Public name for the workspace. The existing /home address remains stable.
export const WORKSPACE_NAMES = {
  tr:'Çalışma Alanım', en:'My Workspace', de:'Mein Arbeitsbereich', ar:'مساحة عملي',
  ku:'Qada Karê Min', es:'Mi espacio de trabajo', ja:'マイワークスペース', 'zh-CN':'我的工作区',
} satisfies Record<NdLang, string>;

export const WORKSPACE_DIRECTORY_MATCHES: Record<keyof typeof HOME_WORKSPACE_COPY, string> = {
  tr: '{tab}: Eşleşme sayısı {n}.',
  en: '{tab} matched: {n}.',
  de: '{tab}: Anzahl der Suchtreffer: {n}.',
  ar: '{tab}: عدد النتائج المطابقة {n}.',
  ku: '{tab}: Hejmara encamên lihevhatî {n} e.',
  es: '{tab}: número de coincidencias: {n}.',
  ja: '{tab}：検索結果 {n} 件。',
  'zh-CN': '{tab}：{n} 条匹配结果。',
};

export type WorkspaceEntryModule = 'nextvoice' | 'nextsupport' | 'nextproject';
type WorkspaceEntryGuide = readonly [purpose: string, outcomeQuestion: string];
export const WORKSPACE_ENTRY_GUIDE: Record<keyof typeof HOME_WORKSPACE_COPY, Record<WorkspaceEntryModule, WorkspaceEntryGuide>> = {
  tr: {
    nextvoice: ['İhtiyacını veya geri bildirimini ilet', 'Öneri uygulandığında, daha önce engelle karşılaşan kişiler işlerini tamamlayabiliyor mu?'],
    nextsupport: ['Bir uygulama sorununa teknik yardım al', 'Sorunu oluşturan adımları yeniden denediğinde işi hata almadan bitirebiliyor musun?'],
    nextproject: ['Planlı çalışma için proje önerisi hazırla', 'Pilot sonrasında, başlangıca göre işi tamamlayabilen ve durumunu görebilen daha fazla kişi var mı?'],
  },
  en: {
    nextvoice: ['Report a need or share feedback', 'After the change, can people who faced the barrier now complete their task?'],
    nextsupport: ['Get technical help with an app problem', 'When you repeat the steps that caused the error, can you finish without it?'],
    nextproject: ['Draft a proposal for planned work', 'Compared with the baseline, can more people finish the task and see its status after the pilot?'],
  },
  de: {
    nextvoice: ['Einen Bedarf melden oder Rückmeldung geben', 'Können Menschen, die zuvor auf eine Hürde stießen, ihre Aufgabe nach der Änderung abschließen?'],
    nextsupport: ['Technische Hilfe bei einem Anwendungsproblem erhalten', 'Lässt sich die Aufgabe ohne Fehler abschließen, wenn du die auslösenden Schritte wiederholst?'],
    nextproject: ['Einen Vorschlag für geplante Arbeit entwerfen', 'Können nach dem Pilotprojekt mehr Menschen die Aufgabe abschließen und ihren Status sehen als vorher?'],
  },
  ar: {
    nextvoice: ['أبلغ عن حاجة أو قدّم ملاحظات', 'هل يستطيع من واجهوا العائق سابقًا إكمال مهمتهم بعد التغيير؟'],
    nextsupport: ['احصل على مساعدة تقنية بشأن مشكلة في التطبيق', 'عند تكرار الخطوات التي تسببت في الخطأ، هل يمكنك إكمال المهمة دون حدوثه؟'],
    nextproject: ['أعد مقترحًا لعمل مخطط له', 'مقارنةً بالوضع الأولي، هل يستطيع عدد أكبر إكمال المهمة ومتابعة حالتها بعد التجربة؟'],
  },
  ku: {
    nextvoice: ['Pêdiviyekê ragihîne an nêrîna xwe bide', 'Piştî guhertinê, kesên ku berê bi astengiyê re rûbirû bûn karê xwe temam dikin?'],
    nextsupport: ['Ji bo pirsgirêka sepanê alîkariya teknîkî bistîne', 'Gava gavên ku bûne sedema çewtiyê dubare dikî, dikarî karê bê çewtî temam bikî?'],
    nextproject: ['Ji bo xebata plankirî pêşniyarek amade bike', 'Piştî ceribandinê, li gorî destpêkê, bêtir kes karê temam dikin û rewşa wî dibînin?'],
  },
  es: {
    nextvoice: ['Comunica una necesidad o comparte tus comentarios', 'Tras el cambio, ¿quienes encontraron el obstáculo pueden completar la tarea?'],
    nextsupport: ['Obtén ayuda técnica para un problema de la aplicación', 'Al repetir los pasos que provocaron el error, ¿puedes terminar la tarea sin que reaparezca?'],
    nextproject: ['Redacta una propuesta para el trabajo planificado', 'Tras el piloto, ¿más personas pueden completar la tarea y consultar su estado que al inicio?'],
  },
  ja: {
    nextvoice: ['必要なことや意見を伝える', '変更後、以前は障壁に直面した人が作業を完了できるようになりましたか？'],
    nextsupport: ['アプリの不具合について技術支援を受ける', 'エラーが起きた手順を繰り返しても、エラーなしで作業を完了できますか？'],
    nextproject: ['計画している作業の提案をまとめる', '試行後は開始前よりも多くの人が作業を完了し、進捗を確認できますか？'],
  },
  'zh-CN': {
    nextvoice: ['报告需求或提供反馈', '改进后，以前遇到障碍的人现在能完成任务吗？'],
    nextsupport: ['就应用问题获得技术支持', '重复导致错误的步骤时，能否在不再出现错误的情况下完成任务？'],
    nextproject: ['起草计划工作的项目提案', '与试点前相比，试点后是否有更多人能完成任务并查看其状态？'],
  },
};
