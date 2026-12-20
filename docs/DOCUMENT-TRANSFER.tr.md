# NextLife belge aktarımı

**Bir belgeyi sürüklemek, belgenin NextStorage’daki belirli sürümünü hedefe bağlar.** Kaynak dosya yerinde kalır. Aktarım tek başına dosya yüklemez, taşımaz, paylaşmaz, istek göndermez ve imza atmaz.

| Akış | Bırakınca |
| --- | --- |
| NextStorage dosya satırı veya Araçlar’daki arama sonucu → Belgeyi görüntüle | Alıcı tam sürümü yetkiyle doğrular ve önizlemeyi açar. |
| Aynı kaynak veya açık önizleme başlığı → Belgeyi imzaya gönder ya da Yeni onay isteği | Alıcı uygun PDF’yi, sürümünü ve belge bilgilerini forma bağlar. Alıcı, onay sırası ve işlem türü otomatik değiştirilmez. |
| Bilgisayardan PDF → Onay formu | Ayrı yerel dosya akışı: dosya forma alınır; NextStorage’a kayıt yalnız istek gönderilirken gerçekleşir. |

## Aramalı belge seçici

**Arama kutusu ve sağındaki Ara düğmesi aynı satırda, eşleşmeler hemen altındadır.** NextApprove’da belge kaynağı olarak NextStorage seçildiğinde uygun PDF listesi arama yapmadan açılır. Yazınca filtrelenir; aramayı temizleyince liste geri gelir. Belgeyi görüntüle aracında liste başlangıçta kapalıdır ve açılır okla açılır. Uzun listeler **Daha fazla göster** ile ilerler. Ok tuşları ve Enter ile de seçim yapılabilir. Onay formunda seçim, belgeyi taslağa bağlar; formu göndermez.

Belge aramaları ortak `SearchPicker` bileşeninin NextStorage uyarlamasını kullanır. Diğer aramalar aynı bileşene veri sağlayıcısını, sonuç etiketini, anahtarı ve seçim eylemini verir; veri veya yetki kurallarını paylaşmak zorunda değildir.

## Modül entegrasyonu

- **Kaynak:** ortak `DocumentReferenceDrag` direktifini içe aktar ve hazır belge satırına `[ndDocumentDrag]="ref"` ekle. `ref`, NextStorage’dan alınan `{objectId, version}` değeridir. Karşılık yoksa `null` ver. Her sürüm ayrı bir referanstır; «en son sürüm»e otomatik geçilmez.
- **Hedef:** ortak `allowDocumentDrop` ve `readDocumentDrop` işlevleriyle referansı al. Format `application/x-nextlife-document-reference+json`, içerik `{"schema":1,"objectId":"<UUID>","version":"<UUID>"}`. Önceki iki uygulama içi format geçiş için okunur; yeni kaynaklar yalnız ortak formatı yazar. Sürükleme yüküne dosya, ad, URL, erişim belirteci veya kişisel veri ekleme.
- **Doğrulama:** referans yetki değildir. Hedef, oturum açmış kullanıcının yetkisiyle NextStorage’daki tam sürümü sorgular; kaynak, sürüm, izin, dosya durumu, tür ve boyutu kendi işlemine göre kontrol eder. İmza isteği yalnızca doğrulanmış, hazır PDF’yi kabul eder. Yetkisiz veya kullanılamayan sürüm işlenmez.
- **Erişilebilirlik:** sürükle-bırak tek yol olmasın. Aramalı seçici, klavye ve açık düğmeler aynı hedefe ulaştırır. Önizleme ve onay taslağı birbirinden ayrı kalır; kayıt gönderimi açık bir kullanıcı eylemidir.

İlk uygulamalar: **NextStorage**, **Araçlar → Belgeyi görüntüle**, **Araçlar → Belgeyi imzaya gönder** ve **NextApprove → Yeni onay isteği**.
