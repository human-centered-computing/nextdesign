# NextEthics — Türkçe gizlilik analizi eki

Bu dosya mevcut İngilizce analizin tamamının çevirisi değildir; 2026-12-05 gizlilik kararını kapsar.

## 2026-12-05 — NextShield kurum içi gizlilik entegrasyonu

NextEthics; amaç, alıcı, veri sınıfı ve artık kimliklendirme riskine göre kurum dışı işlemenin uygunluğunu sürümlü kararla belirler. Maskeleme yapmaz; çalışan NextEthics kural motoru iddiası yoktur. NextAI kararı çıkıştan önce uygular; NextShield kurum içinde maskeleyip geri çözer.

[Ortak gizlilik sözleşmesi](../NextShield/INSTITUTION-PRIVACY.tr.md) uygulanır. Amaç, etkilenen kişiler, veri kategorisi, azaltılan alanlar, alıcı/model, saklama/eğitim koşullarına ilişkin kanıt, artık bağlamsal risk, kural sürümü, sorumlu kişi, bağımsız insan inceleyici ve tekrar değerlendirme tarihi kaydedilir. Tespit sonucu, onay kutusu veya sağlayıcı aboneliği etik karar yerine geçmez. Ham anlatı, sözlük ve geri çözme anahtarı dış loglara veya inceleme üstverisine yazılmaz; korunan kanıt kurum içinde kalır.

Önerilen kararlar: ALLOW_MASKED, LOCAL_ONLY, DENY, HOLD_FOR_REVIEW; bunlar uygulanmış API değildir. Eksik/çözülemeyen kanıtta işlem bekler; daha sıkı kural geçerlidir. CONFIDENTIAL yerel kalır, RESTRICTED reddedilir. İçerik, alıcı, amaç, kural veya kapsam değişince karar tekrar denetlenir. Geri çevrilebilir maskeleme anonimlik değildir; kurumda geri çözülen kişisel verinin işlenmesi sürer.

Kabul testleri; yetkili sentetik işlem, yanlış kurum/alıcı, süresi dolmuş karar/oturum, değişmiş onaylı yük, çalışmayan maskeleme hizmeti, bilinmeyen yer tutucu ve yasak bulut yedeğini kapsar. Tüm çıkış yollarının gerçek sentetik ağ yükleri incelenir; çok dilli kaçırma ölçülür. Yerel pilot ile henüz uygulanmayan belge/NER, dinamik kural ve üretim inceleme kapıları ayrı raporlanır.

## Önerilen varsayılan — yapay zekâya yalnızca NextAI üzerinden erişim

Tüm model ve ajan işlemleri NextAI kataloğu/yetki hizmetini kullanır. NextShield ayrı sağlayıcı kaydı, dış API anahtarı alanı veya tarayıcıdan doğrudan sağlayıcı çağrısı açmaz. Mevcut kopyala/yapıştır geri dönüşü elle inceleme/test akışıdır; ekran içi model seçimi geliştirildiğinde de yönetilen NextAI sözleşmesini çağırmalıdır.

Kurum dışına giden her istekte maskeleme NextAI kapısında otomatik ve zorunlu olmalıdır; kullanıcıya kapatma seçeneği sunulmaz. API, abonelik CLI, ajan/araç, tekrar ve Hybrid aynı denetimden geçer. Kurum dışı yönlendirme tümden kapatılabilir; filtre hatası ham veri gönderme izni değildir. Kurum içi modellerde maskeleme, güvenli varsayılan ve veri sınıfları korunarak kurum politikasına göre seçilebilir. Kullanıcı korunan veriyi yeniden etiketleyerek sınırı aşamaz. Riskli içerikte insan incelemesi otomatik maskelemeye eklenir; onun yerine geçmez. Yüksek risk veya belirsizlikte LOCAL_ONLY ya da HOLD_FOR_REVIEW uygulanır. Bu, tasarım tartışması için önerilen varsayılandır; hassas üretim çıkışı veya dinamik kural motoru bu notla açılmış değildir.

## 2026-12-05 — insan kurulu kararlarının uygulanması

Kurucu, insan kurulunun NextCouncil içindeki yetkili insan kurulu olduğunu doğruladı. Kararı NextCouncil kaydeder; NextEthics kararları gösterir, kapsamlı kurallara dönüştürür, uyumu, kanıtı, ihlali ve düzeltmeyi izler. Ayrı karar organı değildir; otomatik onay veya yapay zekâ kararı oluşturmaz. Kaynak, insan yetkisi, kurum/yayın kapsamı, süre ve geri çekme doğrulanmadan kural açılmaz. Eksik kaynak NOT_CONNECTED; eksik kanıt UNKNOWN/HOLD olur. Teknik temel kontroller kurul kararı olarak sunulmaz.

[Karar/kontrol sözleşmesi](https://github.com/human-centered-computing/nextethics/blob/main/docs/COUNCIL-DECISIONS.tr.md). Mevcut ekran salt okunurdur; yetkili NextCouncil karar bağlantısı henüz çalışmaz. Ayrı bağımsız NextEthics karar yetkisi izlenimi veren önceki ifadeler bu açıklamayla güncellenmiştir.
