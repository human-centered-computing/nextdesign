# NextRole — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan: NROLE-A01, mevcut NROLE-01 kilometre taşları korunur.
- Durum: Öneri, yalnız analiz (27.11.2026; 29.11.2026 güncellemesi).
- Öncelik: P0; insan incelemesi, sorumlu uygulama sahibi ve bağımsız inceleyici gerekir.
- Kaynaklar: [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextRole) · [kişisel Core](https://github.com/muratdelen/NextRole-Core) · [kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextRole) · [yol haritası](README.md) · [OPA](https://github.com/open-policy-agent/opa).

## Önceki analiz ve hazırlık
Asgari yetki ve rol kararlarını yönetmek; faydayı önceden tanımlayıp sonradan bağımsız incelemek. Core yer tutucu, lisans/entegrasyon doğrulanmadı. Keycloak yetki özellikleri ve isteğe bağlı OPA (Apache-2.0) adaydır, kesin seçim yok. Rol/devir, kapsam ve süre, servis düzeyinde uygulama, görev ayrılığı; NextID, NextApproval, NextAudit bağımlılıkları ve bağımsız kayıt sahipliği korunur. Kesin kaynak sürümü, geçmiş, lisans/bağımlılık, yama, güvenlik, bakım, maliyet, erişilebilirlik, gizlilik, taşınabilirlik, yükseltme/geri alma ve alternatifler incelenir. İnsan onaylı ADR, sentetik/izinleri incelenmiş pilot, başlangıç, yararlanıcı, kesin kabul eşiği ve bağımsız inceleyici uygulama öncesi belirlenir. Yetkisiz/kendi kendine/süresi dolmuş atama reddedilir; yönetim yükü, erişim hatası, beklenen/gözlenen/bağımsız doğrulanan fayda, zarar, maliyet, belirsizlik kaydedilir. Çözülmemiş güvenlik/hak sorunu kabul edilmez. Ayrı yetkiyle ürün deposunda geliştirilir. Klonlama, derleme, lisans görüşü, taşıma, satın alma veya dağıtım yapılmış değildir.

## 29.11.2026 analiz eki — kim, nerede, hangi rol?
**Kapsam:** Kurucu, NextID'nin **kim / hangi grup**, NextRole'ün **nerede / hangi rol** sorularına cevap vereceğini netleştirdi. Kullanıcı ve grup oluşturma/üyelik NextID'dedir; NextRole bunları çoğaltmaz. Kullanıcı ve gruba rol atanabilir. Servis hesabı (uygulama, otomasyon, yapay zekâ iş yükü) ayrı insan dışı kimliktir. Harici federasyon sağlayıcısı dış kimliği doğrular; yetkili eşlemeyle NextID kimliğine bağlanır, sağlayıcının kendisi insan/grup rol öznesi değildir. Yalnız dokümantasyon önerisidir; hesap/grup/rol veya erişim yetkisi oluşturulmaz.

**Kanıt:** [NextID analizi](../NextID/ANALYSIS.md); [NextRole planı](README.md) (blob `0711807f2ffecf32dc52d5baf8364a7dd208650c`); [Framework NextRole](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextRole/README.md) (blob `9df99f896ecc22a02ee1b135a86bca4f5dfedea1`); [kişisel uygulama](https://github.com/muratdelen/NextLife/blob/main/apps/NextRole/README.md) (blob `d2610f6af795bc160bbc33dbede58551436342fd`); kişisel Core mevcut, main dalı/depo üstverisi boyut 1, önceki analiz yer tutucu olarak tanımlar. [Harran NextRole yapılandırması](https://github.com/human-centered-computing/nextconfig/blob/main/harran.edu.tr/NextRole/README.md) (blob `6a5ba0245cff90a563a137aa413d0267b7d48b60`), yalnız belge. Eski grup tanımı ifadesi bu kararla netleşir: grup/üyelik NextID, gruba rol bağlama NextRole. Ürün/yapılandırma belgeleri ileride uyumlanacaktır; bu PR yalnız NextRoadmap analizi. Ayrı HCC NextRole ürününe sorgulanan adla erişilemedi; çalışan yetki servisi doğrulanmadı.

| Soru | Modül |
|---|---|
| Kim? | NextID; kullanıcı veya ayrı uygulama/iş yükü kimliği, kimlik doğrulama, hesap ve iptal. |
| Hangi grup? | NextID; grup oluşturma, üyelik ve kararlı grup kimliği. Üyelik her yerde yetkili olmak değildir. |
| Nerede? | NextRole; kurum, gerekirse birim, uygulama, kaynak/proje kapsamı. |
| Hangi rol ve işlemler? | NextRole; rol ve izin, NextID kullanıcı/grup/iş yüküne kapsam, şart, devir, süre ve iptalle atama. Grup üyeliği atanan kapsamlı rolü sağlayabilir; doğrudan atama ayrıdır. |
| Bu işlem onaylı mı? | NextApproval; işlem/sürüm/kapsama özel onay; NextFlow akış. Uygulamalar sunucuda izin denetler. |

Rol ataması önerisi: `(güvenilen kimlik sağlayıcı, kimlik türü, kararlı NextID özne/grup kimliği, kurum, uygulama, kaynak kapsamı, rol, kural sürümü, geçerlilik)`. Atayan/onay, gerekçe, denetim ve iptal kaydı. Federasyon için sağlayıcı + kararlı özne açıkça eşlenir, yalnız e-posta eşitliği yeterli değildir. Farklı kurumlardaki aynı kullanıcı/grup adı aynı kimlik/yetki değildir. Üyelikten çıkma/iptal, test edilmiş süre içinde türeyen izni kaldırır. Çelişki açık onaylı kuralla muhafazakâr çözülür; kapsam/güvenilir kaynak/geçerli yetki eksikliği ve zorunlu hak kısıtında varsayılan ret. Yapay zekâ/servis hesabı ayrı sınırlı ve izlenebilir yetkiye sahiptir; rol adı tek başına insana özgü onay yetkisi vermez.

### İki kurulum biçimi (öneri)
[NextID](../NextID/ANALYSIS.md) analizindeki merkezi, kurumları yalıtılmış realm'lerle barındıran kurulum ve kurumun aynı ürün imajını kendi altyapısında çalıştırdığı bağımsız kurulum desteklenir. NextRole her iki durumda güvenilir sağlayıcı/realm ve kurum kapsamlı rol eşlemesiyle çalışır. Kurumlar arası erişim varsayılan kapalı, federasyon açık güven ve yetki eşlemesine tabi. NextConfig kurum yapılandırmasını/özel referanslarını tutar; gerçek atamalar ve şifreler Git'e yazılmaz.

### Hazırlık ve insan faydası (test edilmedi)
Keycloak/isteğe bağlı OPA adayları korunur; iki rakip yetki otoritesi yok. Rol kataloğu, kaynak/işlem, grup mirası/çelişki, devir/iptal, atama onayı, uygulama sözleşmesi, kurum sınırı ve denetim tanımlanır. Sentetik kullanıcı/grup/iş yükü, üyelikten çıkma, farklı kurumda aynı isim, yanlış uygulama/kaynak, süre/iptal, yetki yükseltme, yasak öz atama, insan/iş yükü ayrımı ve zorunlu bağımsız inceleme test edilir. İki kurulumda aynı yetki anlamı, sunucu denetimi, önbellek/iptal, kesinti davranışı doğrulanır. Erişim kurma/kurtarma süresi, yönetim işi, meşru erişim hatası, yetki aşımı, erişilebilirlik ve hak zararı başlangıçla karşılaştırılır; NextResult gerçek faydayı inceler. Teknoloji seçimi, çalışan ürün, dağıtım veya gerçek test sonucu iddia edilmez. Nihai birleştirme kurucuya aittir; bağımsız inceleyici/uygulama sahibi bekler. AI destekli analiz.

## 01.12.2026 NROLE-A02 — tüm modüllerin rol ve izin kataloğu

Kullanıcı tüm modüllerin kapsanmasını, Docker’da çalıştırmayı, GitHub’a yüklemeyi ve her aşamada analiz/kanıt güncellemesini açıkça istedi. 36 Framework ürünü ve dokuz ilgili çalışma alanı olmak üzere 45 modül için 229 izin sözleşmesi tanımlandı. Mevcut roller korunur; eksik tanımlar eklenir, kullanıcılara/gruplara otomatik yetki verilmez. Planlanan izinler uygulanmış işlem sayılmaz; tüm modüller aktif değildir. İzin haritası gerçek servis denetiminin yerine geçmez.

Web istemcileri kanonik modül altında toplanır; gerçek istemci ve rol kimlikleri korunur. Yanlış modüle atama ve istemciler arası aynı rol adına göre yanlış kaldırma engellenir. Atama/kaldırma ayrıdır; portal rolü otomatik bütün modül yetkisi sayılmaz. 11 servis testi, ortak arayüzde 41 test ve üretim derlemesi geçti. Gerçek NextID/PKCE/MFA/SSO ile HTTPS üzerinden katalog ve sentetik kullanıcıda atama/kaldırma doğrulandı; test kullanıcısı temizlendi. Kişiye özel ayrıca onaylanmış NextOrg erişim düzeltmesi Git’e kullanıcı ataması olarak alınmadı.

[Kaynak sürümleri, gereksinimler ve test kanıtları](DELIVERY-EVIDENCE.md). Bağımsız inceleme, her ürünün ayrıntılı izin/kapsam denetimi, süreli yetki, onay iş akışı, erişilebilirlik ve kurtarma kanıtı sonraki aşamalardadır. Ana dal birleştirmesi veya üretim yayını iddia edilmez.
