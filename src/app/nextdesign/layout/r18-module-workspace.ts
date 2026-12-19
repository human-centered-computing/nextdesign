// Sourced from the reviewed R18 workspace catalog. These records convey design intent only.
export type WorkspacePattern = 'queue' | 'compare' | 'record' | 'table' | 'steps' | 'timeline';

export interface R18WorkspaceDesign {
  readonly name: string;
  readonly layout: WorkspacePattern;
  readonly functions: readonly string[];
  readonly handoff: string;
}

const CATALOG: Readonly<Record<string, R18WorkspaceDesign>> = {
  "nextlife": {"name": "NextLife","layout": "queue","functions": ["Oturum–kurum seçimi","yetkili iş alanını açma","modül kesintisinde güvenli giriş"],"handoff": "Oturum modüle yönlendirir; iş sahibi veya erişim hakkı çıkarmadan önce kurum ve rol uyuşmazlığında başlangıca döner."},
  "nextdesign": {"name": "NextDesign","layout": "compare","functions": ["Görünüm ve dil tercihi","sabit hak ve durum omurgası","geri alınabilir düzen"],"handoff": "Sade ve Ayrıntılı aynı vaka, revizyon ve itirazı koruyamazsa tasarım kabul edilmez; kullanıcı önceki görünüme dönebilir."},
  "nextid": {"name": "NextID","layout": "record","functions": ["Kimlik doğrulama","kurum bağlamı","oturum yenileme veya iptal"],"handoff": "Kimlik doğrulanamazsa vaka verisi açılmaz; anonim kanal izinliyse yeni bir yetki varsaymadan girişe dön."},
  "nextrole": {"name": "NextRole","layout": "table","functions": ["Rol–eylem eşleme","kapsam ve revizyon kontrolü","izin reddi gerekçesi"],"handoff": "Sunucu geçiş anındaki rolü doğrular; rol kaybında taslağı koru ama gönderimi durdur."},
  "nextorg": {"name": "NextOrg","layout": "steps","functions": ["Birim dizini","sorumlu birim atama","devir düzeltilmesi"],"handoff": "Yetkili birim bulunamazsa aktarım yapma; merkez sorumlusu doğru birimi belirlesin."},
  "nextperson": {"name": "NextPerson","layout": "record","functions": ["Profil ve hitap tercihi","kişinin kendi düzeltmesi","profil–yetki ayrımı"],"handoff": "Kişinin tercihleri ile kurum rolünü ayır; kişi eşleştirilemiyorsa vakayı başka kimliğe bağlama."},
  "nextconfig": {"name": "NextConfig","layout": "compare","functions": ["Sürüm ve ortam kaydı","varsayılan ve kurum ayırımı","güvenli geri dönüş"],"handoff": "Yürürlükteki konfigürasyon değişirse riski yeniden değerlendir; önceki güvenli ayara dönülebilsin."},
  "nextlog": {"name": "NextLog","layout": "timeline","functions": ["Olay kimliği","asgarileştirilmiş kayıt","yetkili iz çıkarımı"],"handoff": "Olay izi teknik takibe gider; logda olay görülmesi insan faydası veya karar kanıtı değildir."},
  "nextmonitor": {"name": "NextMonitor","layout": "table","functions": ["Sağlık ve bağımlılık ölçümü","kesinti uyarısı","toparlanma doğrulaması"],"handoff": "Erişilemiyorsa alternatif kanal sun; sağlık normale dönse de insanın vakası otomatik kapanmaz."},
  "nextstorage": {"name": "NextStorage","layout": "table","functions": ["Nesne ve sürüm referansı","izne bağlı yükleme/okuma","geri alma"],"handoff": "Yetkili kanıta süreli referans üret; erişim kalkarsa özet bile yeniden değerlendirilir."},
  "nextdata": {"name": "NextData","layout": "table","functions": ["Kaynak ve birim eşleme","kalite ve eksik değer işaretleme","asgari paylaşılabilir ölçüm"],"handoff": "Ölçümde kaynak, birim ve zaman aralığı uyuşmazsa NextResult’a doğrulanmış veri geçmez."},
  "nextarchive": {"name": "NextArchive","layout": "timeline","functions": ["Saklama kararı","yetkili arşivden geri çağırma","itiraz koruması ve imha incelemesi"],"handoff": "Saklama süresi dolduğunda prosedür işler; aktif itiraz gerekiyorsa hukuka uygun koruma kararı ayrı alınır."},
  "nextintegration": {"name": "NextIntegration","layout": "steps","functions": ["Alan ve kimlik eşleme","alıcı kabulü","tekrar ve hata kuyruğu"],"handoff": "Alıcı aynı olay ve revizyonu kabul etmeden teslim kaydı düşme; çift işlem yerine idempotent tekrar."},
  "nextcollect": {"name": "NextCollect","layout": "steps","functions": ["İzinli kaynak API’sini bağlama","Akan veriyi belirlenen aralıklarla toplama","Yeni kayıtları kaynak ve zaman bilgisiyle NextData’ya aktarma"],"handoff": "Her periyotta yalnızca yeni ve izinli kayıtları NextData’ya aktar. Yetki kalkarsa durdur; aynı kayıt yeniden gelirse ikinci kez ekleme."},
  "nextsearch": {"name": "NextSearch","layout": "queue","functions": ["İzinli indeksleme","kaynak ve sürüm gösterme","yetki bitince sonucu kaldırma"],"handoff": "Arama sonucu yalnız bulunabilirliktir; kaynak sahibinde erişimi yeniden doğrula."},
  "nextknowledge": {"name": "NextKnowledge","layout": "compare","functions": ["Kavram ve kaynak ilişkilendirme","alternatif yorum kaydı","eskimiş bilgiye itiraz"],"handoff": "Terim veya önceki çözüm önerisi kaynak iziyle gelir; çelişkiyi vaka analizinde yeniden aç."},
  "nextdocs": {"name": "NextDocs","layout": "compare","functions": ["Belge taslağı ve sürümü","inceleme ve erişim","kanıta bağlı güncelleme"],"handoff": "Belge revizyonu değiştiğinde ona dayanan onayı ve sonuç iddiasını yeniden incele."},
  "nextform": {"name": "NextForm","layout": "steps","functions": ["Erişilebilir form ve önizleme","doğrulama ve taslak koruma","alternatif başvuru"],"handoff": "İnsan alanı dolduramadıysa süreci durdurmadan alternatif kanal ver; form gönderimi proje değil."},
  "nextmessage": {"name": "NextMessage","layout": "timeline","functions": ["İleti ve konuşma","alıcı yetkisi ve teslim","düzeltme/saklama politikası"],"handoff": "İki yönlü yazışma içerik sahibinde kalır; teslim edilemezse insan için başka kanal öner."},
  "nextnotify": {"name": "NextNotify","layout": "queue","functions": ["Kanal ve tercih seçimi","gönderi ve teslim durumları","kaçırılana alternatif"],"handoff": "İletildi, okundu ve işlem yapıldı ayrı; bildirim hatası süreci gizlice sonlandırmaz."},
  "nextview": {"name": "NextView","layout": "table","functions": ["Vaka görünümü ve filtre","bağlama dönüş","görünüm ile izin ayrımı"],"handoff": "Gösterim filtresi içerik otoritesini değiştirmez; eksik görülen kayıt için kaynağa dön."},
  "nextvoice": {"name": "NextVoice","layout": "record","functions": ["Kişinin özgün sözü","bilgi/iş/ihtiyaç sınıflandırması","yanıt ve yeniden açma"],"handoff": "Kişinin sözü saklanır; bilgi, operasyon ya da yapısal ihtiyaç doğrulanmadan otomatik proje yok."},
  "nextvoicecenter": {"name": "NextVoiceCenter","layout": "queue","functions": ["Birim triyaj kuyruğu","gerekçeli atama veya devir","istisnaları yetkili insana çıkarma"],"handoff": "Birim ataması gerekçeli ve geri alınabilir; yetkisiz atama merkez sahibine geri döner."},
  "nextvoiceresponse": {"name": "NextVoiceResponse","layout": "record","functions": ["Temsilci yanıtı","kişi düzeltmesi/geri çekmesi","bağımsız incelemeye yönlendirme"],"handoff": "Yanıtı alan kişi düzeltebilir ve yeniden açabilir; personel kişi adına sonucu teyit edemez."},
  "nextvote": {"name": "NextVote","layout": "compare","functions": ["Soru ve seçenekler","katılımcı kapsamı","azınlık ve sonuç ayrımı"],"handoff": "Görüş dağılımı analiz için sinyal; azınlık itirazı veya bireysel hak çoğunluk oyuyla kapanmaz."},
  "nextsupport": {"name": "NextSupport","layout": "queue","functions": ["Ürün kullanımı yardımı","teknik sorunu tekrar üretme ve izleme","kurumsal ihtiyacı ayrı bağlama"],"handoff": "Uygulama hatasını teknik biletle takip et; ihtiyaç sürüyorsa kullanıcı izniyle NextVoice bağlantısı oluştur."},
  "nextdeveloper": {"name": "NextDeveloper","layout": "compare","functions": ["Sorunu ve varsayımları ayırma","yazılımsız/kanıt/yazılım denemeleri","gerekçeli seçenek devri"],"handoff": "Alternatifleri kanıtla dener; tekrarlı sistemik ihtiyaç için kanonik analiz önerisini NextRoadmap’e iletir, süreli acil yardımı bekletmez."},
  "nextroadmap": {"name": "NextRoadmap","layout": "timeline","functions": ["Kanonik problem ve kabul ölçütü","varsayım/karşı kanıt sürümleme","planı yeniden açma"],"handoff": "Kanonik analizde gerekçe ve karşı kanıt ilişkilendirilir; değişiklik uygulamayı etkilerse eski onaya dayanma."},
  "nextagora": {"name": "NextAgora","layout": "compare","functions": ["Kaynaklı tartışma","alternatif ve çekince","yetkili analize bağlayıcı olmayan devir"],"handoff": "Görüş ayrılığı kamuya güvenli özetle tartışılır; çıktı bağlayıcı izin değil, analize dönen öneridir."},
  "nextproject": {"name": "NextProject","layout": "steps","functions": ["Sorumlu, kapsam ve aşama","teslim ve geri dönüş planı","yetkili revizyon değişikliği"],"handoff": "Yalnız yetkilendirilmiş kapsamı yürüt; etki ölçülmediyse tamamlanan teslimi vaka kapanışı yapma."},
  "nexttask": {"name": "NextTask","layout": "queue","functions": ["Süreli iş ve sorumlu","kabul kontrolü","tekrar açma veya eskalasyon"],"handoff": "Sorumlu ve kabul ölçütü olan kısa işi yürüt; tekil görevden proje yetkisi doğmaz."},
  "nextcode": {"name": "NextCode","layout": "steps","functions": ["Kod/depo ve barındırma","değişiklik incelemesi","geri dönebilir sürüm"],"handoff": "Sürüm/inceleme/barındırma kaydı; kod gerekli değilse hiç açma, üretim izni yoksa adayda kal."},
  "nextresult": {"name": "NextResult","layout": "compare","functions": ["Başlangıç ve hedef","insanın sonucu ve disconfirming ölçüm","başarısızlığı vakaya geri verme"],"handoff": "Önce başlangıç ve erişim ölçütü; işe yaramadığında vaka yeni revizyonla açılır ve olumsuz bulgu kaybolmaz."},
  "nextflow": {"name": "NextFlow","layout": "steps","functions": ["Olay ve koşul","güvenli bekletme","tekrar ve insan onayı kapısı"],"handoff": "El sıkışmalarını ve süreleri işlet; yetkisiz geçişte dur, insan kararı gereken adımı otomatik geçme."},
  "nextapproval": {"name": "NextApproval","layout": "record","functions": ["İnceleme ve karar sahibi","exact revizyona gerekçeli onay","iptal ve yeniden onay"],"handoff": "Karar vereni ve exact revizyonu bağla; değişen kapsam ya da çekilen izin altında yeniden onay iste."},
  "nextaudit": {"name": "NextAudit","layout": "table","functions": ["Örnekleme ve kapsam","bağımsız karar izi","bulgu iadesi ve takip"],"handoff": "Bağımsız örnek üzerinden karar izini kontrol et; sistemsel bulguyu sahibine iade et, vakayı elinden alma."},
  "nextledger": {"name": "NextLedger","layout": "record","functions": ["Özet taahhüdü","doğrulama kaydı","kişisel içerik dışlama"],"handoff": "Gerekli ise yalnız ispat özeti/bağ kaydet; kişisel içerik veya hatalı karar zincirle meşru olmaz."},
  "nextcontribution": {"name": "NextContribution","layout": "record","functions": ["Katkı beyanı","atıf ve rıza","geri çekme ve itiraz"],"handoff": "Kişi kendi katkısını doğrular; görünürlüğü değiştirmek katkının etkinlik veya mülkiyet kanıtı değildir."},
  "nextreport": {"name": "NextReport","layout": "table","functions": ["Kaynaklı rapor","plan/uygulama/etki ayrımı","gizlilik kontrollü dağıtım"],"handoff": "Teslim, etki, belirsizlik ayrı raporlanır; tarafsız veri yetkisiz dış paylaşılmaz."},
  "nextai": {"name": "NextAI","layout": "record","functions": ["İzinli özet ve soru","alternatif ve belirsizlik","insanın düzenleme veya reddi"],"handoff": "AI taslağı kaynaklı ve düzenlenebilir; kişi reddedebilir, hata varsa işlem kararı insan incelemesine geri döner."},
  "nextshield": {"name": "NextShield","layout": "steps","functions": ["Veri sınıfı ve maskeleme","korunan çıkışı durdurma","onaylı bağlamla geri eşleme"],"handoff": "Veri sınıfı ve koruma sağlanmıyorsa korunan istek çıkmaz; maskeleme aktarım yetkisi vermez."},
  "nexthuman": {"name": "NextHuman","layout": "compare","functions": ["İnsan etkisi incelemesi","kimin yük taşıdığını sorma","tekrar inceleme"],"handoff": "İnsan etkisi ve itiraz erişimini incele; yetkili proje yürütümü veya model önerisi yerine geçmez."},
  "nextcouncil": {"name": "NextCouncil","layout": "queue","functions": ["Yetkili ve bağımsız itiraz","çekilme/çıkar çatışması","gerekçeli karar"],"handoff": "Çıkar çatışması veya hak uyuşmazlığında gerekçeli insan kararı; başvuru ve bağımsız itiraz kanalları ayrı."},
  "nextethics": {"name": "NextEthics","layout": "record","functions": ["Etik ilke ve yürürlük izi","istisna sorusu","taban korumayı zayıflatmama"],"handoff": "Belirsiz normu açık etik soruya çevir; yürürlüğe bağlanmadan özel vaka iznini aşma."},
  "nextsecurity": {"name": "NextSecurity","layout": "table","functions": ["Savunma riski kaydı","yetkili düzeltme ve tedbir","artık riski izleme"],"handoff": "Savunma bulgusu izinli sorumluya gider; risk kabulü güvenliğin veya kullanıcı faydasının kanıtı değildir."},
  "nextarchitecture": {"name": "NextArchitecture","layout": "compare","functions": ["Bağımlılık ve seçenek","uyumluluk kararı","güvenli değişim planı"],"handoff": "Çözüm ölçek veya bağımlılık sınırını aşıyorsa seçenek kaydı döner; mimari çizim çalışma izni değildir."},
  "nextdevops": {"name": "NextDevOps","layout": "timeline","functions": ["Ortam ve dağıtım kontrolü","sürüm geri dönüşü","işletim kanıtı"],"handoff": "Geri dönüşü sürümle bağla; işletim sinyali düzelmiyorsa güvenli duruma dön, kişi etkisini NextResult’a bırak."},
  "nextopensource": {"name": "NextOpenSource","layout": "table","functions": ["Bileşen/lisans incelemesi","kaynak ve sürüm bağı","alternatif veya uyarlama kararı"],"handoff": "Mevcut bileşen sürdürülebilirlik/lisans incelemesinden geçmezse uyarlama ya da yazılımsız seçeneklere dön."},
  "nexthumancenteredtransformationarchitect": {"name": "NextHumanCenteredTransformationArchitect","layout": "steps","functions": ["İnsan ihtiyacını çerçeveleme","alternatifleri kolaylaştırma","insan faydasını sorgulama"],"handoff": "Bu bir insan rolü: seçenekler ve kişi etkisini birlikte değerlendirir; otomatik imtiyaz/ayrı veri kaydı yaratmaz."},
  "nextapi": {"name": "NextAPI","layout": "record","functions": ["API sözleşmesi","sentetik örnek ve hata gösterimi","servis sahibine iade"],"handoff": "Sözleşme testi yanlışsa sağlayıcıya dön; örnek veriyle doğrulama gerçek iş kaydı veya açma yetkisi değil."},
  "nextarticle": {"name": "NextArticle","layout": "timeline","functions": ["Makale ve sürüm kaydı","kanıta bağlı inceleme","insan onaylı yayın"],"handoff": "Araştırma iddiası kanıta ve sürüme bağlanır; insan inceleme/yayın ayrımı yoksa taslaklaşır."},
  "nextsetup": {"name": "NextSetup","layout": "steps","functions": ["Kurulum envanteri","pinli plan ve sağlık kontrolü","geri alma"],"handoff": "Kurulum onayı, pin ve geri dönüş planı olmadan modül açma; yeşil durum iş yetkisi vermez."},
  "nextcatalog": {"name": "NextCatalog","layout": "table","functions": ["Yetenek/ürün dizini","sahip ve bağımlılık","eski kaydı devreden çıkarma"],"handoff": "Bulunan ürün, yetkili kaynağa bağlanır; mükerrer tanımı menü çoğaltmadan eşleştir."},
  "nextevidence": {"name": "NextEvidence","layout": "record","functions": ["Kanıt kimliği ve revizyon","bulgu/plan/referans ayrımı","kısıtlı paylaşım"],"handoff": "Kanıt ve planı ayır; dayanaksız iddia yeniden analize döner, ham içerik herkese açılmaz."},
  "nextvision": {"name": "NextVision","layout": "compare","functions": ["Görüntü alımı ve kalite","belirsiz bulgu çıkarımı","insan doğrulaması"],"handoff": "Görüntüden gelen bulguyu belirsizlik ve kaynağıyla işaretle; kişi üzerinde otomatik karar verme."},
  "nextteach": {"name": "NextTeach","layout": "steps","functions": ["Kişiye uygun konu","örnek ve alıştırma","öğrendiğini ayrı teyit"],"handoff": "Kişiye öğrenme desteği teklif et; erişilebilir yardım ve itiraz için bunu önkoşul yapma."},
  "nextcity": {"name": "NextCity","layout": "queue","functions": ["Kentsel ihtiyaç yönlendirmesi","yetkili kurum kapsamı","sonucu yurttaşa bildirme"],"handoff": "Kent alanında yetkili kurum ve rıza yoksa pilot öneride kalır; yurttaş şikâyetini rastgele yayma."},
  "nexthumanai": {"name": "NextHumanAI","layout": "compare","functions": ["Yetkili yapay zekâ ajanıyla analiz ve taslak hazırlama","dayanak ve belirsizlik","makine kararı yasağı"],"handoff": "Yapay zekâ destekli insan değerlendirmesini öneri tut; NextHuman veya yetkili insan yerine imza atmaz."},
  "nextlawyer": {"name": "NextLawyer","layout": "queue","functions": ["Uzman hukuk incelemesi için yönlendirme","kapsam ve insan denetimi","uygulanabilirliği teyit"],"handoff": "Hukuki yönlendirme insan uzmana gider; model önerisi hukuki yetki veya karar oluşturmaz."},
  "nextlifecoin": {"name": "NextLifeCoin","layout": "record","functions": ["Sembolik takdir ve rıza","itiraz ve görünürlük","ödeme veya yetki olmadığını işaretleme"],"handoff": "Sembolik tanıma değerlendirmeye bağlı; gerçek ekonomik ödeme/transfer veya katkıyı saatle ölçme anlamı yükleme."},
  "nextlife-framework": {"name": "NextLife-Framework","layout": "compare","functions": ["Modül sözleşmelerini izleme","Uyumluluk incelemesi","Geçiş planı"],"handoff": "Sürüm uyumsuzsa önce sahip ve geri dönüş yolu belirlenir."},
  "nextagro": {"name": "NextAgro","layout": "record","functions": ["Saha ihtiyacını alma","Ölçüme dayalı seçenek","Uzman incelemesi"],"handoff": "Ölçümler NextData üzerinden, öneriler saha uzmanının incelemesine gider."},
  "nextenergy": {"name": "NextEnergy","layout": "compare","functions": ["Üretim ve tüketimi karşılaştırma","Ölçüm birimi kontrolü","Tahmin belirsizliği"],"handoff": "Geçerli birimli sayaç ve inverter kaynağını gösterir; karar insanda kalır."},
  "nextgeo": {"name": "NextGeo","layout": "table","functions": ["Mekânsal katman seçimi","Koordinat kökeni","Kısıtlı katman uyarısı"],"handoff": "Yetkili ve kaynağı belli muadili projeye bağlar; kısıtlı katmanı paylaşmaz."},
  "nextiot": {"name": "NextIoT","layout": "timeline","functions": ["Cihaz ölçümü alma","Kalibrasyon ve birim kontrolü","Geç veri ayrımı"],"handoff": "Zamanı, birimi ve revizyonu olan ölçümü NextData üzerinden alan modülüne verir."},
  "nextwater": {"name": "NextWater","layout": "compare","functions": ["Su varlığı ve denge","Sulama seçeneği","Ölçüm hatası ayırımı"],"handoff": "Kişisel olmayan ve yetkili ölçüm NextData üzerinden herhangi bir iş adımına alınabilir."},
};

export const R18_WORKSPACE_IDS = Object.freeze(Object.keys(CATALOG));
export function r18WorkspaceDesign(id: string): R18WorkspaceDesign | undefined {
  return Object.hasOwn(CATALOG, id) ? CATALOG[id] : undefined;
}

export const R18_WORKSPACE_PATTERN_COPY = {
  queue: { tr: 'İş listesi', en: 'Work queue' },
  compare: { tr: 'Seçenekleri karşılaştır', en: 'Compare options' },
  record: { tr: 'Kayıt ve bağlam', en: 'Record and context' },
  table: { tr: 'Tablo ve kaynaklar', en: 'Table and sources' },
  steps: { tr: 'İş adımları', en: 'Work steps' },
  timeline: { tr: 'Zaman çizelgesi', en: 'Timeline' },
} satisfies Record<WorkspacePattern, { tr: string; en: string }>;

export function matchR18Workspace(
  url: string,
  matchedRoute: string | undefined,
  permission: unknown,
  authenticated: boolean,
  hasPermission: (permission: string) => boolean,
): string | undefined {
  if (!authenticated || !matchedRoute || matchedRoute.includes('*')) return undefined;
  const segment = url.split(/[?#]/, 1)[0].split('/').filter(Boolean)[0]?.split(';', 1)[0];
  if (!segment || matchedRoute.split('/', 1)[0] !== segment) return undefined;
  if (permission != null && (typeof permission !== 'string' || !hasPermission(permission))) return undefined;
  if (segment === 'home') return matchedRoute === 'home' ? 'nextlife' : undefined;
  return r18WorkspaceDesign(segment) ? segment : undefined;
}
