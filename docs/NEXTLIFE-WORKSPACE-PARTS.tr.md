# NextLife modül menüleri ve alt modül tasarımları

## Karar

Tek bir modül menüsü şablonu; her modül kendi işlevleri ve mevcut yetkili girişleriyle açılır. Çalışan bir girişe ilişkin menü bağlantısı mevcut rota ve yetkiyle sınırlandırılır; bir tasarımın dizinde bulunması kurulduğu veya çalıştığı anlamına gelmez. Tasarım bağlantıları ayrı **Tasarım** etiketi taşır. Sade/Ayrıntılı aynı sayfanın yalnız ayrıntı düzeyini değiştirir, yetkiyi veya işlemi değiştirmez.

## Kaynak ve kapsam

- [NextAgora R18 modül analizi](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/NEXTLIFE-ALL-MODULES-ANALYSIS.tr.md): 66 tasarım, her biri üç işlev. NextVoice, NextSupport ve NextProject ayrı girişlerdir.
- [NextAgora kişiselleştirme ve mahremiyet](https://github.com/human-centered-computing/nextagora/tree/4985b5e2977a704aa5a97f98c7cfc5a553e61480/NA-00000000004): sağlık ve öğrenme ayrı veri alanları; sağlayıcılara hassas kayıt aktarımı yok. NextAgora katılımında mevcut uygulamaya bağlantı öncelikli.
- NextRoadmap ana dalındaki portal gezinme, modül sorumlulukları ve veri sınırları ile 19 Aralık NextTeach ve NextHealthy analizleri karşılaştırıldı. Özel yol haritası metni veya bağlantıları portalda yayımlanmaz. NextTeach: Kişiler, Eğitimler ve ilerleme, içe aktarma ve yedekleme. Tarihsel 66 tasarımın dışında kalan NextHealthy: Yerel kasa, yerel JSON aktarımı ve genel sağlık rehberi (201 tasarım ekranı, 67 üst modül).
- 66 tasarımlık tarihsel atlasın sayısı değişmez. NextHealthy sol menüye ayrıca eklenir. Yeni servis, API, otomatik yedekleme, veri taşıma veya yetki kurulmaz.

## Gezinme sözleşmesi

Modül özeti: `/<modül>/bilesenler`. Alt bölüm: `/<modül>/bilesen/<bileşen>`. Çalışan bağlantılar mevcut yetkili uygulama rotasında kalır. Eski NextDesign alt bölüm bağlantıları modülün kendi adresine yönlenir. NextDesign’ın mevcut 66 modüllük arayüz atlası değiştirilmez ve yeni ikinci bir atlas yoktur. Tasarım rotaları mevcut localhost ve Superadmin erişimini korur.

Ayrıntılı tanımlar ve bütün bağlantılar her modülün kendi üst menüsünde; kapsam doğrulaması `tests/workspace-parts.test.cjs` içindedir. Alt ekran bir arayüz sözleşmesidir: işlevin backend’i ayrı geliştirme, yetkilendirme ve kabul gerektirir.

## Modül kullanım paneli

Sade görünümde açık modülün amacı görünür. Ayrıntılı görünümde o modülün kullanım alanları, sorumluluk sınırı ve kullanımda dikkat edilecekler açılır. Panel yalnız açıklamayı değiştirir; uygulamanın kendi yetkisi, açık formu ve rota bağlamı değişmez. Tasarım ekranındaki rehber çalışma durumu iddiasında bulunmaz.

## Canlı kişisel çalışma alanı

Yerel çalışma alanının üst kartındaki **Çalışma alanını özelleştir**, kullanıcının erişebildiği modüllerden izlenecek bir modül ekler veya kaldırır. Seçim **Kaydet** ile yalnız bu tarayıcıda, açık NextID hesabına ayrı olarak saklanır. **Varsayılana dön** önerilen modülleri taslağa geri getirir; **Vazgeç** mevcut seçimi korur. Sol menü, Modül Dizini, sabitlenenler ve servis yetkileri değiştirilmez. Artık görünür olmayan bir modül, kaydedilmiş olsa bile kısayol olarak sunulmaz.

Üst alan sabitlenen kısayollardan ayrıdır: kişisel işlem gerektiren bildirimlerin toplamını, seçilen modüllerin doğrulanabilen durumunu ve NextApprove seçilmişse kişisel imza kuyruğunun sayısını gösterir. Açık sekmede kişisel veriler dakikada bir ve uygulamaya dönüldüğünde yenilenir. Kaynak yanıtı yoksa durum bilinmiyor olarak gösterilir; bu, bekleyen işin sıfır olduğu anlamına gelmez.

Modüller düzenleme sırasında yukarı/aşağı taşınabilir. Kişisel bekleyen işler kartı NextNotify'daki işlem gerektiren işlerin toplamıyla birlikte en yeni başlıkları gösterir. Bildirimlerin içeriği veya dış bağlantıları üst karta taşınmaz. Son güncelleme zamanı yalnız doğrulanmış bir veri yanıtını yansıtır.
