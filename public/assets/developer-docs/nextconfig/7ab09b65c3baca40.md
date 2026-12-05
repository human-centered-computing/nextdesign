# NextConfig — kurumsal yapılandırma analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Durum: Gizli bağımsız dokümantasyon çalışma alanı oluşturuldu; 27.11.2026 analiz, 29.11.2026 ek analizi.
- Sorumlu/inceleyici: İnsan bakım sorumlusu tarafından belirlenecek. Canlı yapılandırma veya dağıtım yetkisi yok.
- Kaynaklar: [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main) · [NextID](https://github.com/human-centered-computing/nextid).

## Önceki analiz ve durum
Kurum alan adı ve NextLife modülü bazında sürümlü yapılandırma. Harran ilk kurum; NextLife, NextID, NextRole çift dilli belge klasörleri. Ürün kodu ve imaj bağımsız ürün/Core depolarında; canlı ayar, kişisel veri, parola, anahtar veya gizli dışa aktarma taşınmadı. Şema, modül/sürüm, kurum yetkisi, gizli bilgi referansı, değişiklik onayı, yedek, geri alma ve ortam ayrımı gereklidir. Git geçmişi, şema doğrulama, Docker Compose override, JSON Schema ve onaylı gizli bilgi yönetimi adaydır; lisans/güvenlik/uyum incelenir. Kimlik, rol ve platform ayarı ayrı sahiplikte. Gizli Git deposunun klasörleri tek başına erişim izolasyonu sağlamaz. Gerektiğinde ayrı depolar veya erişim kontrollü saklama; diğer kurumun verisine erişim yok, kimlik bilgileri Git ve kamusal imaj dışında.

Önce yalnız izinli referans incelemesi, sentetik kurum şeması ve dağıtım sözleşmesi, hatalı/yetkisiz/kurumlar arası ayar reddi; üretim dışı kuru çalışma, onay, dağıtım ve geri alma, NextSecurity bağımsız kanıtı. Yapılandırma zamanı, hata, toparlanma ve ayrım ölçülür; gerçek fayda kanıtla, gerçek kurum kurulumu ayrı yetki ve sahip gerektirir.

## 29.11.2026 ek analizi — kurumsal yapılandırma ve iki kurulum biçimi

**Kapsam:** NextID/NextRole (#28) sonrasında kurucu NextConfig analizini onayladı. Gizli depo, alan adı/modül klasör standardı korunur. Yalnız analiz; canlı ayar, kimlik bilgisi, erişim yetkisi, ürün değişikliği, bağlantı veya dağıtım yok.

**Doğrulanan durum:** [NextConfig](https://github.com/human-centered-computing/nextconfig) bağımsız gizli main deposu. [Ana README](https://github.com/human-centered-computing/nextconfig/blob/main/README.md) (blob `5cdf18c27a569eff909b67d12d68c6288a53ddbe`) ilk `harran.edu.tr/` altında NextLife (`9921c68911b3519778639c003fcde9d64e45c16d`), NextID (`136c609b180a302b40a02ae268c750593762429e`), NextRole (`6a5ba0245cff90a563a137aa413d0267b7d48b60`) belgelerini tanımlar. NextID için realm-config, roles-and-groups ve deployment alt klasörleri belgelenmiş. Canlı ayar/hesap/grup etkinliği iddiası yok. Sadece doküman ve üstveri incelendi, gizli değerler veya gerçek kullanıcı dışa aktarmaları okunmadı.

### İnsan ihtiyacı ve mimari
Kurumlar ortak açık kaynak ürünü ayrı kod fork'u, tekrar yönetim ve kontrolsüz kurumlar arası erişim olmadan çalıştırabilmelidir. NextConfig kurum/ortama özgü sürümlü **hedef yapılandırma** ve onaylı dağıtım referanslarını yönetir; ürün kodu, imaj, canlı sır deposu, kimlik veritabanı veya yetki sahibi değildir.

- Alan adı kökü/uygulama alt klasörü korunur; modüller yetkilendirildikçe eklenir. Gizli olmayan önerilen manifest: kararlı kurum kimliği/doğrulanmış alan adı, etkin modüller, sabit sürüm/digest, dil/erişilebilirlik, uç nokta veya korunan referans, bağımlılık, kurulum modu, şema, sorumlu. Geliştirme/test/üretim ayrı, ortam bazlı override ve doğrulanan varsayılanlar. Alan adı/klasör tek başına yetki değildir.
- **Merkezi NextID:** Bir kurulum ayrı kurum realm/tenant'larıyla çalışır; her kurum için güvenilen sağlayıcı/realm, ayrı yönetici kapsamı ve izinli yapılandırma. Ortak işletici/kurum veri sınırları ve bağımlılıklar test edilir.
- **Bağımsız NextID:** Her kurum aynı onaylı imajı kendi sağlayıcı/alan adı, kimlik deposu, ortam ve yönetimiyle çalıştırır; mod ve örnek referansı kaydedilir, ayrı dağıtım onayı. Ayrı ürün fork'u yok.
- NextID kullanıcı, grup, üyelik, servis kimliği ve onaylı federasyon eşlemesini oluşturur/yönetir. NextRole bunlara kapsamlı rol ve izin bağlar; grup kaydı çoğaltmaz. NextConfig onaylı ayar/politika referansı, canlı atama veya kimlik bilgisi değil. Eski NextConfig belgelerinde NextRole'a grup tanımı veren ifade #28 ile uyumlanmalıdır; bu PR farkı kaydeder, ürün/ayar dosyasını değiştirmez.
- NextFlow onaylı değişikliği koordine eder; NextApproval kesin sürüm/ortam/kapsamı onaylar; NextID/NextRole erişimi uygular; NextIntegration izinli gizli olmayan bağlantı ayarını kullanır; NextSecurity ayrım/yapılandırma/toparlanma testini, NextLog/NextAudit denetimi, NextResult gerçek faydayı değerlendirir.

### Yaşam döngüsü ve güvence
1. Sorumlu, amaç, şema, modüller, uyum, varsayılanlar; iki mod sentetik kurumla modellenir. Ortam override ve kayıt sahibi açıktır; bilinmeyen/güvensiz alanlar reddedilir.
2. Sürümlü gizli olmayan değerler incelenir; sırlar uygun kısıtlı depoda tutulur, yalnız referansı kaydedilir. Git/ortak imajda parola, anahtar, token, veri tabanı dökümü, tanımlanabilir atama veya gerçek kullanıcı verisi yok. Loglar ve iç ayarlar korunur. Özel Git deposundaki klasör yetki sınırı değildir; bağımsız kurum operatörlerine erişim verilmeden ayrı depo/erişim kontrollü ayar deposu değerlendirilir.
3. Şema, sabit sürüm, bağımlılık, sağlayıcı/realm/kurum ayrımı, rol eşleme ve sır referans izni doğrulanır; diff ve sentetik/test ortamı kuru çalışma, güncel yetki, bağımsız güvenlik kanıtı ve kesin değişiklik onayı.
4. Yalnız ayrıca yetkilendirilmiş ayarı aşamalı uygula; yedek, sağlık kontrolü, kaynak izi. Canlı sapmayı tespit et, sessizce ezme; sorumluyla uzlaştır, uygunsuz değişikliği engelle, güvenliyse onaylı sürüme geri al. Hedef ve gözlenen durum ayrı. Bu belge gerçek dağıtım yaptırmaz.
5. Onaylı ve uygulanan sürüm, zaman, sahip, doğrulama, istisna, değişiklik/geri alma ve takip kaydı. Eski ayarlar kaldırılır, erişim iptal edilir, saklama uygulanır; raporda sır yok.

**Aday teknoloji:** Git geçmişi, JSON Schema/eşdeğer tipli doğrulama, Docker Compose override, onaylı sır yönetimi. Sürüm/lisans, güvenlik, taşınabilirlik ve işletim karşılaştırılır; kesin seçim yok.

### Önerilen kabul ve fayda (uygulanmadı)
- İki sentetik kurumla merkezi yalıtılmış ve bağımsız aynı imaj kurulumu; şema, modül/imaj, grup/rol ve ortam doğrulaması; yanlış kurum/sağlayıcı, yetkisiz ve kurumlar arası erişim reddi.
- Depo/imaj/log/geçmişte sır veya canlı kullanıcı yok. Sır referans yetkisi, hatalı ayar, sapma, uyumsuz bağımlılık, kısmi güncelleme, yedek/geri yükleme ve geri alma testi; klasörden bağımsız erişim ayrımı.
- Geçerli ayar hazırlama/uygulama süresi, tekrar emeği, hata, kesinti, toparlanma, erişilebilirlik, güvenlik/gizlilik zararları başlangıçla karşılaştırılır; hedef ve takip pilot öncesinde tanımlanır. NextResult gerçek insan faydasını bağımsız değerlendirir. Çalışan dağıtım/test/sonuç iddiası yok.

**Sonraki çalışma:** Sentetik manifest/şema, ortam/kurum sınırı, sır referansı, onay sözleşmesi, doğrulama/kuru çalışma ve geri alma; ürün/özel yapılandırma dokümanlarını ayrı uyumlama. Nihai birleştirme kurucuya aittir; kurum sahibi ve bağımsız inceleyici bekliyor. Yapay zekâ destekli analiz.

## 01.12.2026 — yetkilendirilmiş yerel yapılandırma

Sonraki açık kullanıcı talebiyle yerel Docker kurulumu ve GitHub yüklemesi yapıldı. Harran kurum/birim kataloğu `NextOrg/bootstrap` altında; 1 kurum, 402 ağaç kaydı ve 382 seçilebilir hedef içerir. Kaynak/provenans ve yinelenen kayıt işlemi belgelenir. Parolalar, belirteçler, gerçek geri bildirimler ve kimlik dışa aktarımları Git’e alınmaz. Mevcut parola, MFA, roller ve veritabanı birimleri korunur.

Tüm modül girişleri `https://nextlife.harran.edu.tr/moduladi` biçimindedir. `entryUrl` ve menü doğrulanır; `links` modül girişini, `serviceLinks` açıkça çağrılan servis uçlarını taşır. Sağlıksız veya etkinleştirilmemiş modül menüde aktif gösterilmez. NextID imza/kimlik doğrulama adresi korunur. Bu durum yerel kurulum içindir; farklı kurumların depoya erişim izolasyonu, tam kurtarma/geri alma ve üretim onayı tamamlandı sayılmaz.

[Güncel İngilizce kayıt ve sabit kaynak kanıtı](ANALYSIS.md) · [NLF-A03](../NextLife-Framework/MODULE-ROUTING.md) · [NextOrg](../NextOrg/ANALYSIS.md) · [NextVoice](../NextVoice/ANALYSIS.tr.md). Önceki analiz başlangıç durumu ve yetki sınırları korunmuştur; bağımsız inceleme bekliyor.

## 02.12.2026 — taşınabilir ortam yapılandırması

[NLF-A04](../NextLife-Framework/DOCKER-FIRST-INFRASTRUCTURE.tr.md): ortak ürün imajları, özel kurum/ortam override'leri, profil, sabit imaj/model, kaynak sınırı, izinli sağlayıcı uçları ve sır referansı. Mevcut URL, kimlik, yetki, veri hacmi ve izolasyon standardı korunur. Canlı ayar değişmedi.
