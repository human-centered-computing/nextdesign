# NextHuman — insan merkezli yapay zekâ mimarisi analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Analiz ID: NH-A01, revizyon 1 — 29.11.2026.
- Durum: Önerilen — yalnızca analiz; kurucu bağımsız yapı istedi, ayrıntılı sınırlar incelemeye tabidir.
- Çalışma alanı: özel NextRoadmap/NextHuman. Uygulama deposu, model, dağıtım, bütçe veya atama yetkilendirilmedi.
- Sorumlu insan: HCC karar sahibi; uygulama sahibi, etkilenen insan temsilcileri ve bağımsız inceleyici belirlenecek.
- Atıf: yön kurucuya aittir; mimari öneri yapay zekâ desteklidir. Önceki araştırma kendi kapsamında esas olmaya devam eder.

## 1. İnsan ihtiyacı ve amaç

Tüm HCC ekosistemi için bağımsız bir insan merkezli yapay zekâ yapısı oluşturmak: otomasyon ve model performansından önce gerçek insan ihtiyacını, onuru, iradeyi, hakları, erişilebilirliği ve kanıtlanmış faydayı gözetmek. İnsanlara sorun tanımlama, alternatifleri karşılaştırma, önerileri anlama ve kararların öncesinde/sonrasında etkilerini değerlendirme konusunda destek olmak. Aynı ilkeleri insan, yapay zekâ, otomatik sistem ve hibrit ekiplerin çalışmalarına uygulamak. İnsanları puanlayan bir sistem, ikinci kimlik dizini veya hassas kişisel özellik çıkarımı oluşturmak; insanın karar yetkisini üstlenmek kapsam dışıdır.

## 2. Gözlemlenen mevcut durum ve boşluklar

29.11.2026 görüşmesinde iki yön belirlendi: NextHuman, NextAI'dan ayrı olacak; temel kişi profilleri için bağımsız NextPerson modülüne gerek yok. NextHuman ile mevcut NextHumanAI analizinin kesin ilişkisi, incelemeye sunulan yorumdur: NextHuman bağımsız insan merkezli yapay zekâ yapısı; NextHumanAI bu yapının mevcut uzmanlaşmış insan faydası değerlendirme araştırması/işlevi olacaktır. İkinci bir değerlendirme uygulaması oluşturulmayacaktır. Mevcut klasör ve kararlar korunur.

Belgesel kanıtlar (özel NextRoadmap, çalışma zamanı kanıtı değildir):
- [Next Human AI, NHAI-A01](../NextHumanAI/ANALYSIS.tr.md), İngilizce blob 9bf8acaa93c1133f7d8b67cc8f7a31e0e3a74483; [HCC-R01 araştırması](../Human-Centered-Computing/HUMAN-CENTERED-AI-OVERSIGHT-RESEARCH.tr.md), İngilizce blob 208fb7d7c72107e4f5fb4496229f934253e93980.
- [NextAI](../NextAI/ANALYSIS.md), birleştirilen yol haritası revizyonu 3ab6128ac28e502c473bf39f7a6236189f10cf86: sağlayıcıdan bağımsız ortak yapay zekâ altyapısı.
- [NextID](../NextID/ANALYSIS.tr.md), İngilizce blob 67fa9be3d73ae7f607121057ab0e5a2624208235; [tarihsel NextPerson önerisi](../NextPerson/ANALYSIS.md), blob 158e13574f9cda3dbd762b3c8aa2bd03ae7e6e65.
- [NextCouncil](../NextCouncil/ANALYSIS.md), blob 46af8e94224716aba490632ef37d8406a2718d7a; [Human-Centered Review Council](../Human-Centered-Review-Council/ANALYSIS.md), blob 525e4be03983e0872c1239a9891856870b4f8d0b.

Bu analizde doğrulanmış NextHuman servisi, eğitilmiş model, ölçülmüş etki, onaylı işletim politikası veya deney sonucu yoktur. Uygulama öncesinde varsa tarihsel NextHuman çalışmaları envanterlenir ve isimlendirme netleştirilir.

## 3. Alternatifler ve yeniden kullanım

(a) Mevcut HCC iş akışlarıyla katılımcı insan incelemesi, (b) deterministik kontrol listeleri/kurallar, (c) NextAI arayüzlerini ve NextHumanAI değerlendirme yöntemini kullanan bağımsız insan merkezli yapay zekâ yapısı, (d) yalnızca gerçek bir eksiklik kanıtlanırsa özel modeller karşılaştırılır. (c) önerilen mimari yöndür, model kararı değildir; (a) ve (b) gerekli başlangıç ölçümleri ve alternatif çalışma yollarıdır. Kimlik, kanıt ve sağlayıcı servisleri çoğaltılmaz; yetkili arayüzler yeniden kullanılır. Bileşen seçimi öncesinde kesin üst kaynak sürümü, lisans, köken, bağımlılık güvenliği, bakım, kaynak maliyeti ve veri kullanım koşulları doğrulanır. Yeni Core fork'u, model eğitimi veya sağlayıcı sözleşmesi varsayılmaz.

## 4. Ürün ve mimari

| Sorumlu yapı | Sınır |
|---|---|
| NextHuman | İnsan merkezli yapay zekâ ilkeleri, katılımcı ihtiyaç/fayda bağlamı, vaka düzeyinde yönlendirme ve uzman değerlendirmesinin koordinasyonu; bağımsız politika/sürüm ve üst incelemeye iletim. |
| NextHumanAI | Mevcut uzman yöntem: insan faydası, kanıt, zarar, belirsizlik ve öneri değerlendirmesi; NHAI-A01 kendi alanının esas araştırma kaydıdır. |
| NextAI | Ortak model/sağlayıcı erişimi, yönlendirme ve teknik yönetişim; insan faydası bulguları üzerinde otomatik karar yetkisi yoktur. |
| NextID / NextOrg / NextRole | NextID kişi, hesap, grup ve iş yükü kimliklerini tanımlar; NextOrg kurumsal ilişkileri; NextRole kapsamlı yetkilendirmeyi yönetir. Bağımsız NextPerson kimlik deposu, ikinci kimlik bilgisi deposu veya evrensel kişi dosyası yoktur. |
| NextHumanCenteredTransformationArchitect | İnsan ihtiyaçları, katılımcı dönüşüm tasarımı ve alternatifleri; NextHuman destekler ve değerlendirir, yerine geçmez. |
| NextVoice / NextVote / NextResult | Yetkili katılım, kolektif görüş ve ölçülmüş sonuçlar; oy veya model çıktısı fayda kanıtı sayılmaz. |
| NextAudit / NextSecurity | Bağımsız kanıt, teknik/güvenlik doğrulaması ve bulgular. |
| NextCouncil / Human-Centered Review Council / NextApproval | Yetkin insan incelemesi, üst inceleme, itiraz ve ilgili yetkili onay; yapay zekâ oy veremez, imzalayamaz, onaylayamaz, konseyi etkinleştiremez veya dağıtım yapamaz. |

Kavramsal akış: yetkili ihtiyaç/bağlam ve etkilenen gruplar → erişilebilir alternatifler ve beklenen fayda → kanıta bağlı NextHumanAI incelemesi → bağımsız kontroller ve uygun insan kararı → NextResult gözlemleri ve katılımcı geri bildirimi → düzeltme, itiraz ve yeniden değerlendirme.

Vaka; amaç, yetkili aktör/kurum, etkilenen gruplar, alternatifler, ölçüt/politika sürümü, kanıt revizyonları, beklenen ve gözlemlenen fayda, zarar/belirsizlik, inceleyici, karar ve itiraz durumuna referans verir. Özel profilleri kopyalamak yerine esas veri kaynağına başvurulur. Amaçla sınırlı erişim, kurum izolasyonu (ortak ve kurumun kendi NextID kurulumları), veri minimizasyonu, düzeltme, erişim/saklama kuralları, maskeleme ve manipüle girdi, sızıntı, otomasyona aşırı güven ve çıkar çatışmasına karşı önlemler gerekir. Doğrulanmamış kanıt bilinmeyendir; toplam fayda adına ciddi hak/güvenlik ihlali kabul edilemez. Üretici ve inceleyici ayrılır; manuel alternatif çalışma yolu ile etkilenen kişilerin düzeltme/itiraz imkânı sağlanır. Erişilebilir çok dilli açıklamalar tasarlanır (İngilizce/Türkçe, HCC gereksinimleri doğrultusunda Almanca/Arapça değerlendirilir). Hassas kanıtlar Git'e yazılmadan izlenebilir sürümler korunur.

## 5. Önerilen iş sırası (uygulama yetkisi yok)

1. Hiyerarşi/isim, sorumluluk ve bağımsız incelemeyi doğrula; mevcut çalışmaları envanterle, etkilenen insanların temsilini sağla.
2. NextAI, NextHumanAI, NextID, NextResult ve NextCouncil ile insan merkezli ölçütleri, risk sınıflarını, vaka/kanıt sözleşmelerini ve rol sınırlarını tanımla. Engellenen, ertelenen, koşullu ve uygun öneri ölçütlerini önceden belirle.
3. HCC-R01 kapsamında sentetik ve izin incelemesinden geçmiş senaryoları manuel/deterministik başlangıç yöntemiyle karşılaştır; gizli zararlar, tartışmalı ihtiyaçlar, yanıltıcı iddialar, eksik kanıt, erişilebilirlik engelleri ve kurumlar arası kötüye kullanımı kapsa.
4. Yalnızca ayrı yetkiyle sürümü sabitlenmiş, incelenmiş bileşenler ve bağımsız incelemeyle geri alınabilir küçük bir pilotu değerlendir. İşletim, yerelleştirme, yönetişim ve maliyet kanıtını kaydet; önemli sonuçları olan özerk karar verme yoktur.
5. Gözlemlenen fayda ve zararları başlangıç durumuyla karşılaştır; başarısızlıkları/belirsizlikleri kaydet ve gözden geçir. İleri çalışma insan incelemesine bağlıdır.

## 6. Kabul ve etki

Pilot öncesi faydalananları, örneklemi, süreyi, anlamlı ölçütleri ve eşikleri kararlaştır. Görev başarısı, yük, anlaşılırlık, erişilebilirlik, anlamlı katılım, düzeltme/itiraz imkânı, fayda ve zararın dağılımı, önemli hata tespiti, inceleme süresi ve maliyetini karşılaştır. Kararlaştırılmış test vakalarında tüm yerleştirilmiş kritik engellerin tespiti/üst incelemeye iletilmesi, dayanaksız doğrulanmış fayda iddiası olmaması, yetkisiz/kurumlar arası veri erişimi olmaması, ikinci kimlik kaydı oluşturulmaması, yalnızca AI ile önemli onay verilmemesi ve insan kararının sürüme bağlı izlenebilirliği gerekir. Önemli hata tespitini önceden belirlenen marjla manuel incelemeye karşı daha kötü olmama yönünden sınamak; HCC-R01'in inceleme süresine ilişkin keşif hedefini hipotez olarak ele almak gerekir. Gerçek insan etkisi NextResult ve denetim kanıtıyla bağımsız doğrulanır. Beklenen, gözlemlenen ve bağımsız doğrulanan sonuçlar ayrı tutulur.

## 7. İnceleme ve karar

Kurucu bağımsız NextHuman yapısını ve temel kişi profillerinin NextID içinde olmasını istedi. NextHuman yapısının mevcut NextHumanAI uzman araştırmasıyla ilişkisi onaya sunulan yorumdur, sessiz isim değişikliği veya tekrar değildir. Tarihsel NextPerson kanıtı korunur; gerekirse bağlantılı planlar ayrı kapsamlı incelemede ele alınır. Bu analizle ürün, depo, kimlik, yetki, insan ataması, eğitim, dağıtım veya uygulama değişikliği yapılmaz. İnceleme/birleştirme ve ilerideki uygulama yetkisi ayrı kararlardır.


## 2026-12-01 — NH-P01

NextHuman, iMac ve sunucu için aynı sürümlenmiş Docker Compose sözleşmesi ve donanım profilleriyle planlanır. Başlangıç motoru llama.cpp, model Qwen3-8B-GGUF Q4_K_M, isteğe bağlı arayüz AnythingLLM. Model ve motor değiştirilebilir; NextAI ve NextHumanAI sınırları korunur. Üç sağlayıcı, denetim, GPU kısıtı ve kabul ölçütleri [NH-P01 pilotunda](LOCAL-AI-PILOT.tr.md). Uygulama veya dağıtım yetkisi değildir.

## 2026-12-01 — NC-NH-01: NextCouncil’ın yapay zekâ sistemi

Kurucu, NextHuman’ın NextCouncil çalışmalarında kullanılan insan merkezli yapay zekâ sistemi olduğunu belirledi. Bağımsız mimarisi ve uzman NextHumanAI yöntemi, ortak NextAI altyapısından ayrıdır. Üretilen tüm denetim raporları NextCouncil vakalarında tutulur; analiz, geliştirme ve dağıtım sonrası bulgular yetkili insan kurul üyelerine sunulan tek bir sürümlenmiş, kanıt bağlantılı raporda toplanır. Kurulun kendi nihai raporu ve kararı, aynı çalışma alanında yapay zekâ bulgularından ayrı kaydedilir. Yapay zekâ onay yetkisine sahip değildir; ilk aşamadaki yalnız raporlama kapsamı, bağımsız doğrulama ve ayrı uygulama yetkisi korunur. Bkz. [NC-NH-01](../NextCouncil/ANALYSIS.md).
