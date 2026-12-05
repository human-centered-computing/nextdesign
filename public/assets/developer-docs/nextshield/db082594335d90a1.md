# NextShield / NextAI / NextEthics gizlilik sınırı
[English](INSTITUTION-PRIVACY.md) · [Türkçe](INSTITUTION-PRIVACY.tr.md) · [Deutsch](INSTITUTION-PRIVACY.de.md) · [العربية](INSTITUTION-PRIVACY.ar.md)

## 2026-12-05 — kurum içinde maskeleme ve geri çözme sözleşmesi

Kurucu gereksinimi: kişisel bilgilerin kurum dışındaki yapay zekâ araçlarına açıklanmasını önlemek için gönderilecek içeriğin tamamı kurum içinde maskelenir; yalnızca incelenmiş maskeli içerik gönderilir; gelen yanıtın maskesi kurum içinde, yetkili kullanıcı için çözülür. Amaç veri paylaşımını azaltmak ve işleme sınırını kontrol etmektir. Geri çevrilebilir maskeleme anonimlik veya tüm kişisel veri işlemesinin sona erdiği anlamına gelmez.

1. NextID kimliği, NextRole işlem ve kurum kapsamını doğrular. NextAI amaç, veri sınıfı ve onaylı sağlayıcıyı önce denetler.
2. NextShield metin, talimat, alıntı, getirilen bağlam, araç çıktısı ve kimlik içerebilen üstveriler dahil hazırlanmış isteğin tamamını maskeler. Orijinal içerik, eşleştirme sözlüğü, oturum kimliği ve geri çözme anahtarı kurum güven sınırında kalır.
3. Dış sağlayıcıya yalnızca onaylı maskeli içerik ve gerekli kimliksiz taşıma alanları gider. Orijinal belge, dosya adı, sözlük veya anahtar gitmez. API, abonelik CLI, Hybrid yedekleme, yeniden deneme ve ajan/işçi yolları aynı kurala tabidir.
4. Gelen yanıt aynı kurum/kullanıcı oturumunda geri çözülür. Süresi dolan eşleştirme veya çözülemeyen yer tutucu doğrulanmış çıktı olarak teslim edilmez. Tamamlamada/iptalde sözlük silinir; etkin olmayan oturum 15 dakikada sona erer.
5. Geri çözülen metin kurum içinde hâlâ kişisel veridir. Erişim, amaç, saklama, indirme ve silme kuralları sürer. Maskeleme, sağlayıcının eğitim veya saklama koşullarını kanıtlamaz.

### Uygulanan yerel pilot

NextShield bağımsız FastAPI metin hizmetidir. NextID RS256 imzası, veren, süre, `nextshield-api` hedefi, `institution_id` ve tam `nextshield.view` rolü doğrulanır. Maskeleme, geri çözme, silme ve sözlük inceleme oturum sahibine bağlıdır. NextAI için ayrı servis sırrı vardır; tarayıcıya verilmez. Eşleştirmeler tek süreç RAM'inde tutulur, kalıcı tarayıcı sözlüğü yazılmaz.

NextDesign ortak NextLife kabuğunda `/nextshield` ekranını EN/TR/DE/AR sunar: orijinal/maskeli metin, elle hassas değer ekleme, seçili metni maskeleme, metin dosyasını tarayıcıda okuma, özel sözlük inceleme, paylaşmadan önce kontrol ve yanıtı geri çözme. Tarayıcıda dış sağlayıcı anahtarı veya doğrudan model çağrısı yoktur. NextConfig kaynak sabitleme, özel sır, Docker ağı, yalnızca yerel 8219 portu, HTTPS API ve sağlık denetimli menüyü sağlar.

NextAI dış API/CLI ve eski yardım yollarına maskeleme/geri çözme sınırı ekler; hizmet yoksa dış çağrı durur. CONFIDENTIAL yalnızca yerel, RESTRICTED yasak kalır. `review_required=true`, insanın gerçekten onayladığını göstermez. Hassas gerçek anlatıların otomatik dış işlemesi bu pilotla onaylanmış değildir.

Doğrulama: Python tespit/yetki/oturum yalıtımı testleri, Java istemci ve kayıt testleri, Angular üretim derlemesi, gerçek NextID sentetik kimlikleriyle HTTPS maskeleme/geri çözme/silme ve başka kullanıcıya ret; tarayıcıda kurgusal metinle geri dönüş. Bu kanıtlar bağımsız güvenlik denetimi veya çok dilli tespit başarısı ölçümü değildir.

### PII-Shield incelemesi ve sonraki işler

[PII-Shield `23e10f7`](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709) kaynağındaki yan yana düzen, dosya alanı, sözlük, elle düzeltme ve yanıt geri çözme akışları referanstır. Kod/varlık kopyalanmadan NextLife tasarımına uyarlanır. Kaynakta sözlüğün `sessionStorage` içine yazılması, NER modelinin dışarıdan indirilmesi/önbelleği, PDF işçisi CDN yedeği ve maskeli belgeden ayrı kullanıcı talimatıyla doğrudan sağlayıcı çağrısı ayrıca değerlendirilmelidir; bunlar tek başına veri sızıntısı kanıtı değildir.

PDF/DOCX/UDF/OCR ve NER henüz NextShield'de yoktur. Sonraki aşamada kurum içi sabitlenmiş varlıklar, lisans incelemesi, dosya/bellek/süre sınırı ve dış ağ isteği denetimi gerekir. EN/TR/DE/AR sentetik testlerde kategori bazlı kaçırma/yanlış tespit ve elle düzeltme sonuçları ölçülmelidir. API, CLI, Hybrid, tekrar ve araç yollarının gerçek sentetik ağ yükleri yakalanmalı; orijinal değer/sözlük/anahtar bulunmadığı ve hata halinde dış çağrı yapılmadığı kanıtlanmalıdır.

İnsan onayı; değişmez maskeli yük özeti, amaç, alıcı, kural sürümü ve süreye bağlanmalı; düzenleme onayı geçersiz kılmalıdır. NextEthics kararı, sorumlu kişi ve bağımsız inceleme, artık risk, saklama, hız/yük sınırı, yeniden başlatma ve çok örnekli yalıtım çalışmaları tamamlanmadan üretim güvencesi verilmez. Bu analiz yeni sağlayıcı açmaz, veri sınıfını düşürmez veya üretim yayınına izin vermez.

## Önerilen varsayılan — yapay zekâya yalnızca NextAI üzerinden erişim

Tüm model ve ajan işlemleri NextAI kataloğu/yetki hizmetini kullanır. NextShield ayrı sağlayıcı kaydı, dış API anahtarı alanı veya tarayıcıdan doğrudan sağlayıcı çağrısı açmaz. Mevcut kopyala/yapıştır geri dönüşü elle inceleme/test akışıdır; ekran içi model seçimi geliştirildiğinde de yönetilen NextAI sözleşmesini çağırmalıdır.

Kurum dışına giden her istekte maskeleme NextAI kapısında otomatik ve zorunlu olmalıdır; kullanıcıya kapatma seçeneği sunulmaz. API, abonelik CLI, ajan/araç, tekrar ve Hybrid aynı denetimden geçer. Kurum dışı yönlendirme tümden kapatılabilir; filtre hatası ham veri gönderme izni değildir. Kurum içi modellerde maskeleme, güvenli varsayılan ve veri sınıfları korunarak kurum politikasına göre seçilebilir. Kullanıcı korunan veriyi yeniden etiketleyerek sınırı aşamaz. Riskli içerikte insan incelemesi otomatik maskelemeye eklenir; onun yerine geçmez. Yüksek risk veya belirsizlikte LOCAL_ONLY ya da HOLD_FOR_REVIEW uygulanır. Bu, tasarım tartışması için önerilen varsayılandır; hassas üretim çıkışı veya dinamik kural motoru bu notla açılmış değildir.
