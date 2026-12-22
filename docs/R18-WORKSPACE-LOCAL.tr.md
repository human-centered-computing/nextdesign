# R18: NextLife modül çalışma alanları

## Tasarım dayanakları

- [Dört NextAgora R16 tasarımı](https://github.com/human-centered-computing/nextagora/tree/57154c47aec6263a1ce0b60363cd1b6d4cc33478/NA-00000000001/rands/rand-0016/evidence/designs): ChatGPT’den yardım ve yapısal işin ayrılması; Gemini’den karşılaştırma ve kanıt bağlamı; Claude’dan sade insan dili ve isteğe bağlı ayrıntı; Codex’ten sorumlu, devir ve izlenebilirlik.
- [R17 ortak protokolü](https://github.com/human-centered-computing/nextagora/blob/1fa03c1/NA-00000000001/protocols/r16-r20/README.tr.md): aynı iş, revizyon ve rol sade/ayrıntılı gösterimde değişmez.
- [R18 ortak önizlemesi](https://github.com/human-centered-computing/nextagora/tree/924d1e1fd6f09742c8a359a63a6356f637ae3717/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/): çalışma listesi, karşılaştırma, kayıt, tablo, adımlar ve zaman çizelgesi. Yerel 60 + 6 katalog görünümü ayrı ayrı korunur. Referans: `public/assets/nextdesign/r18-workspaces/index.html#NextDeveloper`.

## Uygulanan ortak yapı

NextLife'ın yetkili Angular ekranında mevcut modül menüsü ve gerçek iş ekranı yerinde kalır. R18 alanı kısa amaç, isteğe bağlı kapsam/bağlantı/başarı ölçütü ve altı tipten uygun düzene sahip modül bağlamını ekler. Ayrıntıyı açma mevcut sayfayı, taslağı, erişim rolünü ya da seçili kaydı değiştirmez. NextDeveloper karşılaştırma, NextVoice iş adımları, NextStorage tablo, NextLog zaman çizelgesi gibi bağlamlar kaynak kataloğundan seçilir. Örnek ekranın düğmeleri ve sentetik verisi kullanıcı ekranına taşınmaz. Sonraki modül metni bir işlem başlatmaz; insan kararı ve gerçek yetkiler mevcut modüllerde kalır.

Uyarlama yalnızca `nextlife.localhost` ve gerçekten eşleşen, giriş yapılmış, izin kontrolünü geçen sayfalara uygulanır. Mobilde ayrıntılar tek sütuna iner; mevcut tema ve odak kontrolleri korunur. Araçlar yalnız mevcut çalışma alanı kontrolünden kullanılabilir; yeni bir araç paneli veya rol eklenmez.

## Sınır ve kabul

66, tasarım kaydı sayısıdır. Arka uç kurulumu olmayan bir kayıt için sahte rota veya çalışan servis görünümü eklenmez. Forgejo gibi ayrı uygulamaların kendi gövdesi bu Angular değişikliğiyle yeniden çizilmez. Sade görünümde amaç okunur; ayrıntı açılıp kapanabilir; gerçek modül aynı kalır; engellenmiş rotada bağlam görünmez. Kaynak metni Türkçe olduğunda ayrıntıda dil işaretlenir. Bu değişiklik modül iş deneylerinin, Superadmin oturumunda uçtan uca tarayıcı testinin veya kullanıcı çıktısının kanıtı değildir.
