export interface ModuleRoadmapReview {
  readonly order: number;
  readonly sourceLine: number;
  readonly sourceEnd: number;
  readonly purpose: string;
  readonly boundary: string;
  readonly handoff: string;
  readonly criterion: string;
  readonly contacts: readonly string[];
}

const source = 'https://github.com/human-centered-computing/nextroadmap/blob/ebef93e27959deb33b7fc6be651f74735d8abbca/NextRoadmap/Module-Analysis/2026-12-17/R18-Design-Basis.tr.md';
// Design evidence only: generated from the pinned NextRoadmap write-up, not from service status.
const reviewByModule: Readonly<Record<string, ModuleRoadmapReview>> = {
  "nextlife": {
    "order": 1,
    "sourceLine": 55,
    "sourceEnd": 59,
    "purpose": "Oturum–kurum seçimi; yetkili iş alanını açma; modül kesintisinde güvenli giriş.",
    "boundary": "Çalışma alanı kabuğu NextLife ürününde; iş kayıtları kendi modüllerinde.",
    "handoff": "Oturum modüle yönlendirir; iş sahibi veya erişim hakkı çıkarmadan önce kurum ve rol uyuşmazlığında başlangıca döner.",
    "criterion": "Farklı kurum oturumuyla açıldığında yalnız yetkili alanlar listelensin; servis kesildiğinde alternatif giriş görünsün, vaka kaybolmasın.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextdesign",
      "nextconfig"
    ]
  },
  "nextdesign": {
    "order": 2,
    "sourceLine": 61,
    "sourceEnd": 65,
    "purpose": "Görünüm ve dil tercihi; sabit hak ve durum omurgası; geri alınabilir düzen.",
    "boundary": "Görünüm ve bileşen sözleşmesi; vaka dosyası veya rol vermez.",
    "handoff": "Sade ve Ayrıntılı aynı vaka, revizyon ve itirazı koruyamazsa tasarım kabul edilmez; kullanıcı önceki görünüme dönebilir.",
    "criterion": "Sade/Ayrıntılı, dil ve kenar tercihi değişince vaka, revizyon, rol ve itiraz aynı kalsın; klavye odağı geri dönsün.",
    "contacts": [
      "nextlife",
      "nextrole",
      "nextview"
    ]
  },
  "nextid": {
    "order": 3,
    "sourceLine": 75,
    "sourceEnd": 79,
    "purpose": "Kimlik doğrulama; kurum bağlamı; oturum yenileme veya iptal.",
    "boundary": "Kimlik bilgileri, oturum ve hesap referansları; kişinin tüm yaşam kayıtları değil.",
    "handoff": "Kimlik doğrulanamazsa vaka verisi açılmaz; anonim kanal izinliyse yeni bir yetki varsaymadan girişe dön.",
    "criterion": "Oturum iptali ve kurum değişiminden sonra eski oturumla korunan kayıt okunamasın.",
    "contacts": [
      "nextconfig",
      "nextrole"
    ]
  },
  "nextrole": {
    "order": 4,
    "sourceLine": 81,
    "sourceEnd": 85,
    "purpose": "Rol–eylem eşleme; kapsam ve revizyon kontrolü; izin reddi gerekçesi.",
    "boundary": "Rol/izin ataması ve politika; kimlik NextID, kurumsal üyelik NextOrg.",
    "handoff": "Sunucu geçiş anındaki rolü doğrular; rol kaybında taslağı koru ama gönderimi durdur.",
    "criterion": "İzin kaldırıldığında eski ekrandan gönderim reddedilsin; kişisel taslak korunup ret gerekçesi gösterilsin.",
    "contacts": [
      "nextid",
      "nextorg"
    ]
  },
  "nextorg": {
    "order": 5,
    "sourceLine": 87,
    "sourceEnd": 91,
    "purpose": "Birim dizini; sorumlu birim atama; devir düzeltilmesi.",
    "boundary": "Kurumsal yapının alan kaydı; kimlik doğrulama veya tüm kişisel profil değil.",
    "handoff": "Yetkili birim bulunamazsa aktarım yapma; merkez sorumlusu doğru birimi belirlesin.",
    "criterion": "Yetkili birim bulunamadığında devir gerçekleşmesin; düzeltmeden sonra gönderen ve alıcı aynı devir kimliğini görsün.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextconfig"
    ]
  },
  "nextperson": {
    "order": 6,
    "sourceLine": 93,
    "sourceEnd": 97,
    "purpose": "Profil ve hitap tercihi; kişinin kendi düzeltmesi; profil–yetki ayrımı.",
    "boundary": "Kişi görünümü ve eşleme; eğitim/geri bildirim gibi asıl kayıt alan modülünde kalır.",
    "handoff": "Kişinin tercihleri ile kurum rolünü ayır; kişi eşleştirilemiyorsa vakayı başka kimliğe bağlama.",
    "criterion": "Kişi profilini düzeltebilsin; değişiklik rol yetkisi vermesin ve yanlış kişinin kaydına yansımasın.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextorg",
      "nextintegration",
      "nextcollect"
    ]
  },
  "nextconfig": {
    "order": 7,
    "sourceLine": 99,
    "sourceEnd": 103,
    "purpose": "Sürüm ve ortam kaydı; varsayılan ve kurum ayırımı; güvenli geri dönüş.",
    "boundary": "Kurum yapılandırması; ürün kodu, bilginin asıl alan kaydı veya kimlik doğrulayıcı değil.",
    "handoff": "Yürürlükteki konfigürasyon değişirse riski yeniden değerlendir; önceki güvenli ayara dönülebilsin.",
    "criterion": "Hatalı ayar sürümü yalıtılmış ortamda geri alınsın; A kurumunun ayarı B kurumunu değiştirmesin.",
    "contacts": [
      "nextsetup",
      "nextid"
    ]
  },
  "nextlog": {
    "order": 8,
    "sourceLine": 287,
    "sourceEnd": 291,
    "purpose": "Olay kimliği; asgarileştirilmiş kayıt; yetkili iz çıkarımı.",
    "boundary": "Olayın kaydı; olayın doğru veya faydalı olduğunu doğrulamaz.",
    "handoff": "Olay izi teknik takibe gider; logda olay görülmesi insan faydası veya karar kanıtı değildir.",
    "criterion": "Kaynak olay ile log kimliği eşleşsin; hassas metin loga düşmesin ve log tek başına vaka kapatmasın.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextmonitor",
      "nextaudit"
    ]
  },
  "nextmonitor": {
    "order": 9,
    "sourceLine": 293,
    "sourceEnd": 297,
    "purpose": "Sağlık ve bağımlılık ölçümü; kesinti uyarısı; toparlanma doğrulaması.",
    "boundary": "Operasyon sinyali; kurulum ve modül yaşam döngüsü sahibi NextSetup.",
    "handoff": "Erişilemiyorsa alternatif kanal sun; sağlık normale dönse de insanın vakası otomatik kapanmaz.",
    "criterion": "Kesilen servis, çalışan katalog kartından ayrışsın; servis dönse de açık vakalar otomatik kapanmasın.",
    "contacts": [
      "nextlog",
      "nextsetup"
    ]
  },
  "nextstorage": {
    "order": 10,
    "sourceLine": 119,
    "sourceEnd": 123,
    "purpose": "Nesne ve sürüm referansı; izne bağlı yükleme/okuma; geri alma.",
    "boundary": "Dosya baytları; belgenin iş anlamı NextDocs, arşiv politikası NextArchive.",
    "handoff": "Yetkili kanıta süreli referans üret; erişim kalkarsa özet bile yeniden değerlendirilir.",
    "criterion": "Yetkili dosyayı yeniden başlatma sonrası aynı özetle indirsin; yetkisiz erişim ve karantinadaki dosya engellensin.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextconfig"
    ]
  },
  "nextdata": {
    "order": 11,
    "sourceLine": 125,
    "sourceEnd": 129,
    "purpose": "Kaynak ve birim eşleme; kalite ve eksik değer işaretleme; asgari paylaşılabilir ölçüm.",
    "boundary": "Veri tanımı/yönetişimi; alan kayıtları ve ham içerik kendini üreten sistemde.",
    "handoff": "Ölçümde kaynak, birim ve zaman aralığı uyuşmazsa NextResult’a doğrulanmış veri geçmez.",
    "criterion": "Kullanım izni geri çekilen veri kümesi arama ve yeni dışa aktarımlardan düşsün; kaynağın sürümü görünür kalsın.",
    "contacts": [
      "nextethics",
      "nextstorage",
      "nextintegration",
      "nextcollect"
    ]
  },
  "nextarchive": {
    "order": 12,
    "sourceLine": 131,
    "sourceEnd": 135,
    "purpose": "Saklama kararı; yetkili arşivden geri çağırma; itiraz koruması ve imha incelemesi.",
    "boundary": "Arşiv yaşam döngüsü; aktif ürün kaydının sahibi değildir.",
    "handoff": "Saklama süresi dolduğunda prosedür işler; aktif itiraz gerekiyorsa hukuka uygun koruma kararı ayrı alınır.",
    "criterion": "Saklama ve yetki kurallarına göre bir kayıt arşivden geri getirilsin; izinsiz silme veya geri açma olmasın.",
    "contacts": [
      "nextstorage",
      "nextdata",
      "nextrole",
      "nextaudit"
    ]
  },
  "nextintegration": {
    "order": 13,
    "sourceLine": 137,
    "sourceEnd": 141,
    "purpose": "Alan ve kimlik eşleme; alıcı kabulü; tekrar ve hata kuyruğu.",
    "boundary": "Bağlantı ve aktarım sözleşmesi; kaynak kaydını veya iş kararını sahiplenmez.",
    "handoff": "Alıcı aynı olay ve revizyonu kabul etmeden teslim kaydı düşme; çift işlem yerine idempotent tekrar.",
    "criterion": "Aynı olay yinelendiğinde tek sonuç oluşsun; alıcının reddi kaynakta açık bir durum üretsin.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextconfig",
      "nextlog"
    ]
  },
  "nextcollect": {
    "order": 14,
    "sourceLine": 143,
    "sourceEnd": 147,
    "purpose": "İzinli toplama şablonu; kapsam ve amaç kontrolü; silme/düzeltme yönlendirmesi.",
    "boundary": "Toplama işi ve alım izi; veri yönetişimi NextData, etki hükmü NextResult.",
    "handoff": "Toplu alım kapsamıyla bireysel talebi ayır; amaç değişirse toplama onayına dön.",
    "criterion": "Kaynağı ve onayı belirtilmeyen veri toplama işlemi başlamasın; doğrulama hatası özgün girdiyi değiştirmesin.",
    "contacts": [
      "nextintegration",
      "nextdata",
      "nextstorage",
      "nextrole"
    ]
  },
  "nextsearch": {
    "order": 15,
    "sourceLine": 149,
    "sourceEnd": 153,
    "purpose": "İzinli indeksleme; kaynak ve sürüm gösterme; yetki bitince sonucu kaldırma.",
    "boundary": "Arama indeksi türetilmiştir; kayıt doğruluğu kaynak modüle aittir.",
    "handoff": "Arama sonucu yalnız bulunabilirliktir; kaynak sahibinde erişimi yeniden doğrula.",
    "criterion": "Yetkili sonuçta kaynak gösterilsin; yetkisiz belge başlığı, özeti ve sonuç sayısı üzerinden sızmasın.",
    "contacts": [
      "nextrole",
      "nextintegration",
      "nextdata"
    ]
  },
  "nextknowledge": {
    "order": 16,
    "sourceLine": 155,
    "sourceEnd": 159,
    "purpose": "Kavram ve kaynak ilişkilendirme; alternatif yorum kaydı; eskimiş bilgiye itiraz.",
    "boundary": "Bilgi koleksiyonu ve açıklama; belge veya araştırma kanıtının sahibi değildir.",
    "handoff": "Terim veya önceki çözüm önerisi kaynak iziyle gelir; çelişkiyi vaka analizinde yeniden aç.",
    "criterion": "Tarihi geçmiş bilgi güncel görünmesin; kullanıcı kaynağın sürümüne gidebilsin ve hatayı bildirebilsin.",
    "contacts": [
      "nextdocs",
      "nextsearch",
      "nextdata",
      "nextai"
    ]
  },
  "nextdocs": {
    "order": 17,
    "sourceLine": 161,
    "sourceEnd": 165,
    "purpose": "Belge taslağı ve sürümü; inceleme ve erişim; kanıta bağlı güncelleme.",
    "boundary": "Belgenin editoryal yaşam döngüsü; ham nesne NextStorage’da.",
    "handoff": "Belge revizyonu değiştiğinde ona dayanan onayı ve sonuç iddiasını yeniden incele.",
    "criterion": "Belge revizyonu, dosya sürümü ve onaylı kopya ayrışsın; eski revizyon yayıma geçmesin.",
    "contacts": [
      "nextstorage",
      "nextid",
      "nextrole",
      "nextapproval"
    ]
  },
  "nextform": {
    "order": 18,
    "sourceLine": 175,
    "sourceEnd": 179,
    "purpose": "Erişilebilir form ve önizleme; doğrulama ve taslak koruma; alternatif başvuru.",
    "boundary": "Form şeması ve gönderim kaydı; başvurunun kurumsal hükmünü vermez.",
    "handoff": "İnsan alanı dolduramadıysa süreci durdurmadan alternatif kanal ver; form gönderimi proje değil.",
    "criterion": "Eski form sürümüyle iletim reddedilsin; geçerli alanlar taslakta korunsun ve örnek veri gerçek gönderime dönüşmesin.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextdata",
      "nextflow"
    ]
  },
  "nextmessage": {
    "order": 19,
    "sourceLine": 181,
    "sourceEnd": 185,
    "purpose": "İleti ve konuşma; alıcı yetkisi ve teslim; düzeltme/saklama politikası.",
    "boundary": "Konuşma ve mesaj; vaka görevi/kararı değildir.",
    "handoff": "İki yönlü yazışma içerik sahibinde kalır; teslim edilemezse insan için başka kanal öner.",
    "criterion": "Kuruma ait mesaj yalnız yetkili alıcıya ulaştırılsın; yanlış alıcıya gönderim ve sessiz tekrar engellensin.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextnotify"
    ]
  },
  "nextnotify": {
    "order": 20,
    "sourceLine": 187,
    "sourceEnd": 191,
    "purpose": "Kanal ve tercih seçimi; gönderi ve teslim durumları; kaçırılana alternatif.",
    "boundary": "Bildirim kuyruğu ve teslim kanalı; karar veya iş içeriği değil.",
    "handoff": "İletildi, okundu ve işlem yapıldı ayrı; bildirim hatası süreci gizlice sonlandırmaz.",
    "criterion": "Yinelenen olay tek uyarı üretsin; yetki kaybında bildirim ayrıntısı açılmasın.",
    "contacts": [
      "nextmessage",
      "nextrole",
      "nextconfig"
    ]
  },
  "nextview": {
    "order": 21,
    "sourceLine": 67,
    "sourceEnd": 71,
    "purpose": "Vaka görünümü ve filtre; bağlama dönüş; görünüm ile izin ayrımı.",
    "boundary": "Görselleştirme sunumu; ham veri ve ölçüm sahibi kaynak modüldür.",
    "handoff": "Gösterim filtresi içerik otoritesini değiştirmez; eksik görülen kayıt için kaynağa dön.",
    "criterion": "Görünüm değişikliği iş kaydını değiştirmesin; farklı cihazda aynı kişi ve kurum için tanımlı tercih uygulansın.",
    "contacts": [
      "nextdesign",
      "nextdata",
      "nextrole",
      "nextresult"
    ]
  },
  "nextvoice": {
    "order": 22,
    "sourceLine": 193,
    "sourceEnd": 197,
    "purpose": "Kişinin özgün sözü; bilgi/iş/ihtiyaç sınıflandırması; yanıt ve yeniden açma.",
    "boundary": "Özgün geri bildirim, izleme ve yetkili takip; görev NextTask, proje NextProject, fayda ölçümü NextResult.",
    "handoff": "Kişinin sözü saklanır; bilgi, operasyon ya da yapısal ihtiyaç doğrulanmadan otomatik proje yok.",
    "criterion": "Kişinin özgün ifadesi ve düzeltme geçmişi korunsun; doğrudan yardım proje açmayı gerektirmesin.",
    "contacts": [
      "nextvoicecenter",
      "nextorg",
      "nexttask",
      "nextproject",
      "nextmessage",
      "nextresult"
    ]
  },
  "nextvoicecenter": {
    "order": 23,
    "sourceLine": 199,
    "sourceEnd": 203,
    "purpose": "Birim triyaj kuyruğu; gerekçeli atama veya devir; istisnaları yetkili insana çıkarma.",
    "boundary": "NextVoice’un merkezi vaka çalışma alanı; ayrı ürün veya ana kayıt yaratmaz.",
    "handoff": "Birim ataması gerekçeli ve geri alınabilir; yetkisiz atama merkez sahibine geri döner.",
    "criterion": "Merkez görevlisi yalnız kendi kapsamındaki başvuruyu görsün; kabul/iadede özgün ifade değişmesin.",
    "contacts": [
      "nextvoice",
      "nextorg",
      "nextrole"
    ]
  },
  "nextvoiceresponse": {
    "order": 24,
    "sourceLine": 205,
    "sourceEnd": 209,
    "purpose": "Temsilci yanıtı; kişi düzeltmesi/geri çekmesi; bağımsız incelemeye yönlendirme.",
    "boundary": "NextVoice’un temsilci çalışma alanı; özgün ifadeyi değiştirmez.",
    "handoff": "Yanıtı alan kişi düzeltebilir ve yeniden açabilir; personel kişi adına sonucu teyit edemez.",
    "criterion": "Başvuran yanıtı aynı kayıtta revizyonuyla görsün; yanıt, kişinin itiraz hakkını kapatmasın.",
    "contacts": [
      "nextvoicecenter",
      "nextmessage",
      "nexttask",
      "nextproject"
    ]
  },
  "nextvote": {
    "order": 25,
    "sourceLine": 211,
    "sourceEnd": 215,
    "purpose": "Soru ve seçenekler; katılımcı kapsamı; azınlık ve sonuç ayrımı.",
    "boundary": "Oy/anket kaydı ve toplulaştırma; kuralın bağlayıcılığı ayrı yetkide.",
    "handoff": "Görüş dağılımı analiz için sinyal; azınlık itirazı veya bireysel hak çoğunluk oyuyla kapanmaz.",
    "criterion": "Tekil uygun oy ile tekrar denemesi ayrışsın; sonuç görünümünden oy veren kimliği çıkarılamasın.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextdata",
      "nextresult"
    ]
  },
  "nextsupport": {
    "order": 26,
    "sourceLine": 217,
    "sourceEnd": 221,
    "purpose": "Ürün kullanımı yardımı; teknik sorunu tekrar üretme ve izleme; kurumsal ihtiyacı ayrı bağlama.",
    "boundary": "Yazılım destek kaydı; genel kurumsal ihtiyaç girişi NextVoice’dur.",
    "handoff": "Uygulama hatasını teknik biletle takip et; ihtiyaç sürüyorsa kullanıcı izniyle NextVoice bağlantısı oluştur.",
    "criterion": "Uygulama arızası ayrı destek kaydına gitsin; kurum sorunu yanlışlıkla destek kaydında kapatılmasın.",
    "contacts": [
      "nextlife",
      "nextmessage",
      "nextrole",
      "nextai",
      "nextvoice",
      "nextdeveloper"
    ]
  },
  "nextdeveloper": {
    "order": 27,
    "sourceLine": 225,
    "sourceEnd": 229,
    "purpose": "Sorunu ve varsayımları ayırma; yazılımsız/kanıt/yazılım denemeleri; gerekçeli seçenek devri.",
    "boundary": "Çözüm keşfi, deneme ve teslim hazırlığı; kanonik analiz NextRoadmap, yürütme NextProject, kod NextCode.",
    "handoff": "Alternatifleri kanıtla dener; tekrarlı sistemik ihtiyaç için kanonik analiz önerisini NextRoadmap’e iletir, süreli acil yardımı bekletmez.",
    "criterion": "Aynı ihtiyaç için yazılımsız alternatif de gösterilsin; yeni kanıt geldiğinde eski onay kullanılmasın.",
    "contacts": [
      "nextai",
      "nextroadmap",
      "nextagora",
      "nextproject",
      "nextcode",
      "nexthuman",
      "nextaudit",
      "nextresult"
    ]
  },
  "nextroadmap": {
    "order": 28,
    "sourceLine": 231,
    "sourceEnd": 235,
    "purpose": "Kanonik problem ve kabul ölçütü; varsayım/karşı kanıt sürümleme; planı yeniden açma.",
    "boundary": "Projeye ait tek yetkili analiz dizini; çalışma zamanı iş motoru değildir.",
    "handoff": "Kanonik analizde gerekçe ve karşı kanıt ilişkilendirilir; değişiklik uygulamayı etkilerse eski onaya dayanma.",
    "criterion": "Öneri, kabul edilen analiz ve yürürlükteki sürüm ayırt edilsin; kararın kaynak kanıtı açılabilsin.",
    "contacts": [
      "nextdeveloper",
      "nextagora",
      "nextproject",
      "nextresult"
    ]
  },
  "nextagora": {
    "order": 29,
    "sourceLine": 237,
    "sourceEnd": 241,
    "purpose": "Kaynaklı tartışma; alternatif ve çekince; yetkili analize bağlayıcı olmayan devir.",
    "boundary": "Tartışma/tur kaydı; nihai operasyon kararı veya saha kanıtı değil.",
    "handoff": "Görüş ayrılığı kamuya güvenli özetle tartışılır; çıktı bağlayıcı izin değil, analize dönen öneridir.",
    "criterion": "İnsan ve yapay zekâ katkıları doğru atfedilsin; tur kilitliyken geçmiş kayıt sessizce değiştirilmesin.",
    "contacts": [
      "nextroadmap",
      "nextethics",
      "nextarticle",
      "nextcouncil"
    ]
  },
  "nextproject": {
    "order": 30,
    "sourceLine": 243,
    "sourceEnd": 247,
    "purpose": "Sorumlu, kapsam ve aşama; teslim ve geri dönüş planı; yetkili revizyon değişikliği.",
    "boundary": "Proje yaşam döngüsü ve aşama; teknik deneme NextDeveloper, insandaki sonuç NextResult.",
    "handoff": "Yalnız yetkilendirilmiş kapsamı yürüt; etki ölçülmediyse tamamlanan teslimi vaka kapanışı yapma.",
    "criterion": "Yalnız yetkili kararın doğru revizyonundan proje açılsın; yeniden iletim ikinci proje üretmesin.",
    "contacts": [
      "nexttask",
      "nextapproval",
      "nextroadmap",
      "nextdeveloper",
      "nextresult"
    ]
  },
  "nexttask": {
    "order": 31,
    "sourceLine": 249,
    "sourceEnd": 253,
    "purpose": "Süreli iş ve sorumlu; kabul kontrolü; tekrar açma veya eskalasyon.",
    "boundary": "Görev ve takip kaydı; kararın kime ait olduğunu kaynaktan devralır.",
    "handoff": "Sorumlu ve kabul ölçütü olan kısa işi yürüt; tekil görevden proje yetkisi doğmaz.",
    "criterion": "Görev değişimi devri kabul eden kişiye bağlansın; görev tamamlamak insan etkisi değerlendirmesini otomatik kapatmasın.",
    "contacts": [
      "nextvoice",
      "nextproject",
      "nextflow",
      "nextnotify",
      "nextrole"
    ]
  },
  "nextcode": {
    "order": 32,
    "sourceLine": 255,
    "sourceEnd": 259,
    "purpose": "Kod/depo ve barındırma; değişiklik incelemesi; geri dönebilir sürüm.",
    "boundary": "Kaynak kod/teslim izi ve yerel Git işlemi; kurum yapılandırması ve Gates ayrı.",
    "handoff": "Sürüm/inceleme/barındırma kaydı; kod gerekli değilse hiç açma, üretim izni yoksa adayda kal.",
    "criterion": "Kod gerekmeyen yol depo açmasın; gereken yolda incelenebilir fark, test ve yetkili teslim ayrı gösterilsin.",
    "contacts": [
      "nextdeveloper",
      "nextproject",
      "nextid",
      "nextdevops"
    ]
  },
  "nextresult": {
    "order": 33,
    "sourceLine": 299,
    "sourceEnd": 303,
    "purpose": "Başlangıç ve hedef; insanın sonucu ve disconfirming ölçüm; başarısızlığı vakaya geri verme.",
    "boundary": "İnsan faydası değerlendirme kaydı ve kapsamı; görev kapanışı değil.",
    "handoff": "Önce başlangıç ve erişim ölçütü; işe yaramadığında vaka yeni revizyonla açılır ve olumsuz bulgu kaybolmaz.",
    "criterion": "Kuyruk azalması ile erişim doğrulaması ayrı kaydedilsin; olumsuz veya belirsiz sonuç geri incelemeye gidebilsin.",
    "contacts": [
      "nextvoice",
      "nextvote",
      "nextproject",
      "nextaudit",
      "nextreport"
    ]
  },
  "nextflow": {
    "order": 34,
    "sourceLine": 261,
    "sourceEnd": 265,
    "purpose": "Olay ve koşul; güvenli bekletme; tekrar ve insan onayı kapısı.",
    "boundary": "Süreç örneğinin yürütüm durumu; görev/karar sahipliği kaynak modülde.",
    "handoff": "El sıkışmalarını ve süreleri işlet; yetkisiz geçişte dur, insan kararı gereken adımı otomatik geçme.",
    "criterion": "Yenilenen akış adımı doğru vaka sürümünü kullansın; başarısız devir tamamlandı görünmesin.",
    "contacts": [
      "nextintegration",
      "nextapproval",
      "nexttask",
      "nextlog"
    ]
  },
  "nextapproval": {
    "order": 35,
    "sourceLine": 349,
    "sourceEnd": 353,
    "purpose": "İnceleme ve karar sahibi; exact revizyona gerekçeli onay; iptal ve yeniden onay.",
    "boundary": "Onay kaydı; kararı veren kişi veya yetki politikasının sahibi değil.",
    "handoff": "Karar vereni ve exact revizyonu bağla; değişen kapsam ya da çekilen izin altında yeniden onay iste.",
    "criterion": "Yetkili insan yalnız tam revizyonu onaylayabilsin; yeni revizyon önceki onayı devralmasın.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextcouncil",
      "nextethics",
      "nextlog"
    ]
  },
  "nextaudit": {
    "order": 36,
    "sourceLine": 305,
    "sourceEnd": 309,
    "purpose": "Örnekleme ve kapsam; bağımsız karar izi; bulgu iadesi ve takip.",
    "boundary": "Denetim bulgusu ve kontrol izi; ham alan kayıtlarını yönetmez.",
    "handoff": "Bağımsız örnek üzerinden karar izini kontrol et; sistemsel bulguyu sahibine iade et, vakayı elinden alma.",
    "criterion": "Olay izi ile denetim bulgusu ayrışsın; denetçi kanıta yetkisi ölçüsünde erişsin ve düzeltme açık kalsın.",
    "contacts": [
      "nextlog",
      "nextevidence",
      "nextledger",
      "nextrole",
      "nextresult"
    ]
  },
  "nextledger": {
    "order": 37,
    "sourceLine": 311,
    "sourceEnd": 315,
    "purpose": "Özet taahhüdü; doğrulama kaydı; kişisel içerik dışlama.",
    "boundary": "Paylaşılan bütünlük izi; asıl belge ve katkı değeri kaynak modülde.",
    "handoff": "Gerekli ise yalnız ispat özeti/bağ kaydet; kişisel içerik veya hatalı karar zincirle meşru olmaz.",
    "criterion": "Yerelde doğrulama referansı aynı özeti versin; hassas kayıtlar deftere yazılmasın; yazma yetkisi varsayılmasın.",
    "contacts": [
      "nextcontribution",
      "nextapproval",
      "nextaudit",
      "nextrole"
    ]
  },
  "nextcontribution": {
    "order": 38,
    "sourceLine": 317,
    "sourceEnd": 321,
    "purpose": "Katkı beyanı; atıf ve rıza; geri çekme ve itiraz.",
    "boundary": "Katkı ve görünürlük geçmişi; işin veya insanın değeri hakkında otomatik hüküm değil.",
    "handoff": "Kişi kendi katkısını doğrular; görünürlüğü değiştirmek katkının etkinlik veya mülkiyet kanıtı değildir.",
    "criterion": "Kişi kendi katkısını doğrulasın; görünürlük veya paylaşım iptali uygulansın ve insan onayı atlanmasın.",
    "contacts": [
      "nextid",
      "nextrole",
      "nextaudit",
      "nextledger"
    ]
  },
  "nextreport": {
    "order": 39,
    "sourceLine": 323,
    "sourceEnd": 327,
    "purpose": "Kaynaklı rapor; plan/uygulama/etki ayrımı; gizlilik kontrollü dağıtım.",
    "boundary": "Rapor yayın kaydı; ölçüm ve kaynak veri sahibini ikame etmez.",
    "handoff": "Teslim, etki, belirsizlik ayrı raporlanır; tarafsız veri yetkisiz dış paylaşılmaz.",
    "criterion": "Raporda ölçütün paydası, tarih aralığı ve veri kaynağı görünür olsun; kapsam dışı kayıtlar dahil olmasın.",
    "contacts": [
      "nextresult",
      "nextdata",
      "nextaudit",
      "nextrole"
    ]
  },
  "nextai": {
    "order": 40,
    "sourceLine": 355,
    "sourceEnd": 359,
    "purpose": "İzinli özet ve soru; alternatif ve belirsizlik; insanın düzenleme veya reddi.",
    "boundary": "Model yönlendirme ve çalışma durumu; iş/proje/etik kararının sahibi değildir.",
    "handoff": "AI taslağı kaynaklı ve düzenlenebilir; kişi reddedebilir, hata varsa işlem kararı insan incelemesine geri döner.",
    "criterion": "Yalnız aktif sağlayıcı seçilsin; korunan veri filtresiz gönderilmesin; öneri insan kararı sayılmasın.",
    "contacts": [
      "nextshield",
      "nextid",
      "nextconfig"
    ]
  },
  "nextshield": {
    "order": 41,
    "sourceLine": 361,
    "sourceEnd": 365,
    "purpose": "Veri sınıfı ve maskeleme; korunan çıkışı durdurma; onaylı bağlamla geri eşleme.",
    "boundary": "Filtre ve eşleme işlem sınırı; kişisel veri deposu veya AI sağlayıcısı değil.",
    "handoff": "Veri sınıfı ve koruma sağlanmıyorsa korunan istek çıkmaz; maskeleme aktarım yetkisi vermez.",
    "criterion": "Korunan içerikte filtre yoksa dış gönderim durmalı; açık veri yolu ve kalıcı kayıt oluşturmama ayrı doğrulanmalı.",
    "contacts": [
      "nextai",
      "nextrole",
      "nextdata",
      "nextethics"
    ]
  },
  "nexthuman": {
    "order": 42,
    "sourceLine": 367,
    "sourceEnd": 371,
    "purpose": "İnsan etkisi incelemesi; kimin yük taşıdığını sorma; tekrar inceleme.",
    "boundary": "İnsan merkezli kontrol ve değerlendirme izi; model çalıştırmaz veya onay vermez.",
    "handoff": "İnsan etkisi ve itiraz erişimini incele; yetkili proje yürütümü veya model önerisi yerine geçmez.",
    "criterion": "İnsan kararı açıkça kayda bağlansın; başka kullanıcıya ait değerlendirme ve otomatik onay engellensin.",
    "contacts": [
      "nexthumanai",
      "nextethics",
      "nextaudit",
      "nextresult",
      "nextcouncil"
    ]
  },
  "nextcouncil": {
    "order": 43,
    "sourceLine": 373,
    "sourceEnd": 377,
    "purpose": "Yetkili ve bağımsız itiraz; çekilme/çıkar çatışması; gerekçeli karar.",
    "boundary": "Kurul değerlendirmesi ve yetkisi; teknik imza/approval primitive ayrı.",
    "handoff": "Çıkar çatışması veya hak uyuşmazlığında gerekçeli insan kararı; başvuru ve bağımsız itiraz kanalları ayrı.",
    "criterion": "Çıkar çatışması ve çekilme kaydedilsin; kurul kararıyla bireysel itiraz yolu birbirini kapatmasın.",
    "contacts": [
      "nextapproval",
      "nextethics",
      "nextrole",
      "nextagora",
      "nextaudit"
    ]
  },
  "nextethics": {
    "order": 44,
    "sourceLine": 379,
    "sourceEnd": 383,
    "purpose": "Etik ilke ve yürürlük izi; istisna sorusu; taban korumayı zayıflatmama.",
    "boundary": "Etik vaka ve karar bağlantısı; resmi karar yetkili insanda/kurulda.",
    "handoff": "Belirsiz normu açık etik soruya çevir; yürürlüğe bağlanmadan özel vaka iznini aşma.",
    "criterion": "Politika sürümü ve istisna gerekçesi görülsün; kurum ayarı temel korumaları zayıflatamasın.",
    "contacts": [
      "nextcouncil",
      "nextapproval",
      "nextdata",
      "nextshield",
      "nextaudit"
    ]
  },
  "nextsecurity": {
    "order": 45,
    "sourceLine": 385,
    "sourceEnd": 389,
    "purpose": "Savunma riski kaydı; yetkili düzeltme ve tedbir; artık riski izleme.",
    "boundary": "Güvenlik değerlendirme kaydı; gerçek üretim sisteminde işlem yetkisi vermez.",
    "handoff": "Savunma bulgusu izinli sorumluya gider; risk kabulü güvenliğin veya kullanıcı faydasının kanıtı değildir.",
    "criterion": "Kapsam sınırları ve olay yükseltmesi izlenebilsin; bulgu ekranı hassas operasyon ayrıntısı sızdırmasın.",
    "contacts": [
      "nextarchitecture",
      "nextdevops",
      "nextaudit",
      "nextlog"
    ]
  },
  "nextarchitecture": {
    "order": 46,
    "sourceLine": 391,
    "sourceEnd": 395,
    "purpose": "Bağımlılık ve seçenek; uyumluluk kararı; güvenli değişim planı.",
    "boundary": "Mimari karar/kontrat; ürün kodu ve onaylar ilgili sahiplerde.",
    "handoff": "Çözüm ölçek veya bağımlılık sınırını aşıyorsa seçenek kaydı döner; mimari çizim çalışma izni değildir.",
    "criterion": "Bağımlılık değişiminde etkilenen sözleşmeler ve geri dönüş planı listelensin; görev sahibine bağlansın.",
    "contacts": [
      "nextroadmap",
      "nextdeveloper",
      "nextsecurity",
      "nextintegration"
    ]
  },
  "nextdevops": {
    "order": 47,
    "sourceLine": 267,
    "sourceEnd": 271,
    "purpose": "Ortam ve dağıtım kontrolü; sürüm geri dönüşü; işletim kanıtı.",
    "boundary": "İşletim değişikliği izi; kod ve proje sahipliğini devralmaz.",
    "handoff": "Geri dönüşü sürümle bağla; işletim sinyali düzelmiyorsa güvenli duruma dön, kişi etkisini NextResult’a bırak.",
    "criterion": "Kurulum ve geri dönüş aynı sabit sürümlerle prova edilsin; dağıtım ile etki durumu ayrı kalsın.",
    "contacts": [
      "nextcode",
      "nextsetup",
      "nextmonitor",
      "nextconfig",
      "nextsecurity"
    ]
  },
  "nextopensource": {
    "order": 48,
    "sourceLine": 273,
    "sourceEnd": 277,
    "purpose": "Bileşen/lisans incelemesi; kaynak ve sürüm bağı; alternatif veya uyarlama kararı.",
    "boundary": "Upstream araştırma/uyarlama kaydı; kararı ve ürün sürümünü tek başına sahiplenmez.",
    "handoff": "Mevcut bileşen sürdürülebilirlik/lisans incelemesinden geçmezse uyarlama ya da yazılımsız seçeneklere dön.",
    "criterion": "Kaynak, sürüm ve lisans izi doğrulansın; üst bağımlılık testleri NextLife kabulü olarak sayılmasın.",
    "contacts": [
      "nextroadmap",
      "nextarchitecture",
      "nextdeveloper"
    ]
  },
  "nexthumancenteredtransformationarchitect": {
    "order": 49,
    "sourceLine": 279,
    "sourceEnd": 283,
    "purpose": "İnsan ihtiyacını çerçeveleme; alternatifleri kolaylaştırma; insan faydasını sorgulama.",
    "boundary": "Uzmanlık analizi ve yöntem; bağlayıcı yetki, lisanslı mesleki statü ya da kişisel profil değil.",
    "handoff": "Bu bir insan rolü: seçenekler ve kişi etkisini birlikte değerlendirir; otomatik imtiyaz/ayrı veri kaydı yaratmaz.",
    "criterion": "Yazılım uzmanı olmayan kişi ihtiyacı ve insan etkisini tarif edebilsin; proje ya da kod zorunlu olmasın.",
    "contacts": [
      "nextvoice",
      "nextroadmap",
      "nextdeveloper",
      "nextproject",
      "nextresult"
    ]
  },
  "nextapi": {
    "order": 50,
    "sourceLine": 167,
    "sourceEnd": 171,
    "purpose": "API sözleşmesi; sentetik örnek ve hata gösterimi; servis sahibine iade.",
    "boundary": "API dokümantasyonu ve test kataloğu; alan verisi alan modülünde.",
    "handoff": "Sözleşme testi yanlışsa sağlayıcıya dön; örnek veriyle doğrulama gerçek iş kaydı veya açma yetkisi değil.",
    "criterion": "Sözleşme, yetki ve hata çıktıları eşleşsin; örnek denemede canlıya yazma seçeneği olmasın.",
    "contacts": [
      "nextintegration",
      "nextrole"
    ]
  },
  "nextarticle": {
    "order": 51,
    "sourceLine": 329,
    "sourceEnd": 333,
    "purpose": "Makale ve sürüm kaydı; kanıta bağlı inceleme; insan onaylı yayın.",
    "boundary": "Makale, inceleme ve yayın sürümü; ham veri veya kurul yetkisi değil.",
    "handoff": "Araştırma iddiası kanıta ve sürüme bağlanır; insan inceleme/yayın ayrımı yoksa taslaklaşır.",
    "criterion": "LaTeX ve kaynak sürümü yeniden üretilebilsin; iç kontrol akran hakemliği veya dergi kabulü olarak gösterilmesin.",
    "contacts": [
      "nextagora",
      "nextroadmap",
      "nextcouncil",
      "nextapproval",
      "nextevidence"
    ]
  },
  "nextsetup": {
    "order": 52,
    "sourceLine": 105,
    "sourceEnd": 109,
    "purpose": "Kurulum envanteri; pinli plan ve sağlık kontrolü; geri alma.",
    "boundary": "Kurulum görevi ve yaşam döngüsü; kurum ayarı NextConfig, gözlem NextMonitor.",
    "handoff": "Kurulum onayı, pin ve geri dönüş planı olmadan modül açma; yeşil durum iş yetkisi vermez.",
    "criterion": "Kurulu, menüde ve sağlıklı durumları ayrı doğru gösterilsin; kullanıcı onayı olmadan etkinleşmesin.",
    "contacts": [
      "nextcatalog",
      "nextconfig",
      "nextid",
      "nextmonitor"
    ]
  },
  "nextcatalog": {
    "order": 53,
    "sourceLine": 111,
    "sourceEnd": 115,
    "purpose": "Yetenek/ürün dizini; sahip ve bağımlılık; eski kaydı devreden çıkarma.",
    "boundary": "Kurulum referansı; NextDesign menü kataloğu veya gerçek servis durumu değil.",
    "handoff": "Bulunan ürün, yetkili kaynağa bağlanır; mükerrer tanımı menü çoğaltmadan eşleştir.",
    "criterion": "Dosya/kart/kurulum ayrımı yapılabilsin; takma adlar çift sayılmasın ve durum kaynağı gösterilsin.",
    "contacts": [
      "nextsetup",
      "nextconfig"
    ]
  },
  "nextevidence": {
    "order": 54,
    "sourceLine": 335,
    "sourceEnd": 339,
    "purpose": "Kanıt kimliği ve revizyon; bulgu/plan/referans ayrımı; kısıtlı paylaşım.",
    "boundary": "Kanıt kaydı refs/erişim; ham kaynak gerekli olduğunda sahibinde.",
    "handoff": "Kanıt ve planı ayır; dayanaksız iddia yeniden analize döner, ham içerik herkese açılmaz.",
    "criterion": "Kanıt kaynağı ve revizyonu kontrol edilsin; erişim izni olmayan kişiye önizleme veya paylaşım bağlantısı açılmasın.",
    "contacts": [
      "nextaudit",
      "nextresult",
      "nextroadmap",
      "nextagora",
      "nextrole"
    ]
  },
  "nextvision": {
    "order": 55,
    "sourceLine": 411,
    "sourceEnd": 415,
    "purpose": "Görüntü alımı ve kalite; belirsiz bulgu çıkarımı; insan doğrulaması.",
    "boundary": "Görsel işleme ürün ve deney kayıtları; NextView gösterim, NextResult insan etkisi.",
    "handoff": "Görüntüden gelen bulguyu belirsizlik ve kaynağıyla işaretle; kişi üzerinde otomatik karar verme.",
    "criterion": "Kurgusal görüntüde ölçüm ile model tahmini ayrışsın; yetki ve insan doğrulaması olmadan sonuç işlem başlatmasın.",
    "contacts": [
      "nextdata",
      "nextrole",
      "nextstorage",
      "nextsecurity",
      "nextcollect"
    ]
  },
  "nextteach": {
    "order": 56,
    "sourceLine": 417,
    "sourceEnd": 421,
    "purpose": "Kişiye uygun konu; örnek ve alıştırma; öğrendiğini ayrı teyit.",
    "boundary": "Eğitim içeriği ve öğrenme yöntemi; resmi yetkinlik/başarı kaydı değil.",
    "handoff": "Kişiye öğrenme desteği teklif et; erişilebilir yardım ve itiraz için bunu önkoşul yapma.",
    "criterion": "Kişi hedefi ve öğrenme hızına göre ilerlesin; örnek çıktı öğrenme kazanımıymış gibi raporlanmasın.",
    "contacts": [
      "nextai"
    ]
  },
  "nextcity": {
    "order": 57,
    "sourceLine": 423,
    "sourceEnd": 427,
    "purpose": "Kentsel ihtiyaç yönlendirmesi; yetkili kurum kapsamı; sonucu yurttaşa bildirme.",
    "boundary": "Alan projesinin kanonik analizi, NextRoadmap; kurumsal operasyon sahibi değildir.",
    "handoff": "Kent alanında yetkili kurum ve rıza yoksa pilot öneride kalır; yurttaş şikâyetini rastgele yayma.",
    "criterion": "Sentetik olayda veya veri eksikliğinde kaynak ve insan incelemesi açık kalsın; gerçek kent kaydı açılmasın.",
    "contacts": [
      "nextagora",
      "nextvoice",
      "nextroadmap",
      "nextproject",
      "nextresult"
    ]
  },
  "nexthumanai": {
    "order": 58,
    "sourceLine": 397,
    "sourceEnd": 401,
    "purpose": "İnsan incelemesine model ön işlemi; dayanak ve belirsizlik; makine kararı yasağı.",
    "boundary": "AI destek raporu; NextHuman çerçevesi, karar yetkisi insanda.",
    "handoff": "Yapay zekâ destekli insan değerlendirmesini öneri tut; NextHuman veya yetkili insan yerine imza atmaz.",
    "criterion": "Panel kendiliğinden çalışma alanı verisini çekmesin; yalnız etkin sağlayıcılar listelensin, öneri otomatik işlem yapmasın.",
    "contacts": [
      "nextai",
      "nexthuman",
      "nextaudit",
      "nextethics"
    ]
  },
  "nextlawyer": {
    "order": 59,
    "sourceLine": 403,
    "sourceEnd": 407,
    "purpose": "Uzman hukuk incelemesi için yönlendirme; kapsam ve insan denetimi; uygulanabilirliği teyit.",
    "boundary": "Yasal analiz notu; resmi işlem ve profesyonel karar değildir.",
    "handoff": "Hukuki yönlendirme insan uzmana gider; model önerisi hukuki yetki veya karar oluşturmaz.",
    "criterion": "Kaynak ve yargı alanı belirtilsin; taslak profesyonel görüş veya otomatik hukuki işlem sayılmasın.",
    "contacts": [
      "nextethics",
      "nextroadmap"
    ]
  },
  "nextlifecoin": {
    "order": 60,
    "sourceLine": 341,
    "sourceEnd": 345,
    "purpose": "Sembolik takdir ve rıza; itiraz ve görünürlük; ödeme veya yetki olmadığını işaretleme.",
    "boundary": "Pilot kavram; asıl katkı NextContribution, makbuz NextLedger.",
    "handoff": "Sembolik tanıma değerlendirmeye bağlı; gerçek ekonomik ödeme/transfer veya katkıyı saatle ölçme anlamı yükleme.",
    "criterion": "Katkı tanıması para, transfer edilebilir varlık veya hak ediş olarak gösterilmesin; itiraz ve insan onayı açık olsun.",
    "contacts": [
      "nextcontribution",
      "nextledger",
      "nextethics"
    ]
  },
  "nextlife-framework": {
    "order": 61,
    "sourceLine": 435,
    "sourceEnd": 435,
    "purpose": "Mimari sözleşme ve bağımsız modül kataloğu.",
    "boundary": "Ürün uygulaması ve sürümleri modüllerin kendi depolarındadır.",
    "handoff": "",
    "criterion": "Bir modül sözleşmesi değiştiğinde sahip, uyumluluk ve geçiş planı doğrulansın.",
    "contacts": []
  },
  "nextagro": {
    "order": 62,
    "sourceLine": 436,
    "sourceEnd": 436,
    "purpose": "Üniversite–çiftçi işbirliği; saha sorunu, öneri ve sonuç.",
    "boundary": "Tarım bilgisi burada; ham telemetri burada tutulmaz.",
    "handoff": "",
    "criterion": "Sentetik bir tarım vakasında önerinin kaynağı, belirsizliği ve insan incelemesi korunsun.",
    "contacts": []
  },
  "nextenergy": {
    "order": 63,
    "sourceLine": 437,
    "sourceEnd": 437,
    "purpose": "Üretim, tüketim ve enerji dengesi.",
    "boundary": "Saha telemetrisi NextIoT; elektrik sistemi otomatik kontrol edilmez.",
    "handoff": "",
    "criterion": "Sayaç ve inverter verisi aynı birime çevrilsin; tahmin ile ölçüm ayrı gösterilsin.",
    "contacts": [
      "nextiot"
    ]
  },
  "nextgeo": {
    "order": 64,
    "sourceLine": 438,
    "sourceEnd": 438,
    "purpose": "Parsel ve mekânsal katmanlar.",
    "boundary": "Harita teknik bağlamdır; tapu mülkiyeti doğrulaması değildir.",
    "handoff": "",
    "criterion": "Koordinat dönüşümü, kaynak ve kısıtlı katman erişimi sentetik konumlarla doğrulansın.",
    "contacts": []
  },
  "nextiot": {
    "order": 65,
    "sourceLine": 439,
    "sourceEnd": 439,
    "purpose": "Cihaz kimliği ve ham ölçüm akışı.",
    "boundary": "Alan modülleri ölçümü yorumlar; sınırsız yapay zekâ–cihaz komutu yoktur.",
    "handoff": "",
    "criterion": "Mükerrer, geç gelen ve eksik ölçüm ayrı ele alınsın; birim ve kalibrasyon görünsün.",
    "contacts": []
  },
  "nextwater": {
    "order": 66,
    "sourceLine": 440,
    "sourceEnd": 440,
    "purpose": "Su varlıkları, denge ve sulama önerileri.",
    "boundary": "Cihaz komutu NextIoT; içilebilirlik onayı vermez.",
    "handoff": "",
    "criterion": "Sentetik su dengesinde planlanan sulama, olası kaçak ve ölçüm hatası ayrışsın.",
    "contacts": [
      "nextiot"
    ]
  }
};

export const ROADMAP_REVIEW_ORDER = Object.freeze(Object.keys(reviewByModule));

export function roadmapReview(id: string): ModuleRoadmapReview | undefined {
  return Object.hasOwn(reviewByModule, id) ? reviewByModule[id] : undefined;
}

export function reviewSource(review: ModuleRoadmapReview): string {
  return source + '#L' + review.sourceLine + (review.sourceLine === review.sourceEnd ? '' : '-L' + review.sourceEnd);
}

export function neighboringReviews(id: string): { previous?: string; next?: string } {
  const index = ROADMAP_REVIEW_ORDER.indexOf(id);
  return index < 0 ? {} : { previous: ROADMAP_REVIEW_ORDER[index - 1], next: ROADMAP_REVIEW_ORDER[index + 1] };
}
