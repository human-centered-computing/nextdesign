# NextDesign · Ortak kabuk ve modül ekranı teslimi

[English](WORKFLOW.md) · [Türkçe](WORKFLOW.tr.md) · [Modül sayfası](../README.tr.md)

Ortak ön yüz kabuğu, tema ve uygulama ekranları NextDesign’a aittir. Bir ekran adresi bağımsız servisin kurulu, izinli veya çalışır olduğunu kanıtlamaz.

![İş akışı adımları ve durma koşulu](../assets/workflow.tr.svg)

## Algoritma

1. **Modül ekranını veya ortak parçayı seç.** İşin modül ekranına, ortak kabuğa, tema paketine veya bağımsız ön yüze ait olduğunu belirle. Etkilenen adresleri kaydet.
2. **Ortak tasarım ve dil davranışını kullan.** Tasarım belirteçlerini, menüyü ve dil geri dönüşünü yeniden kullan. Metin ve odak tek bir görünüme bağımlı olmasın.
3. **Paketlemeden önce davranışı incele.** Değişen ekranlarda klavye, odak, uyarlanabilir düzen, kontrast ve sağdan sola akışı sına. Gözlemi ve doğrulanmayan durumları kaydet.
4. **Arayüzü çalışma durumuyla eşleştir.** Menü özelliğini, izni, kurulu değil/devre dışı/erişilemiyor/sağlıklı durumlarını ayrı kanıtla. Yer tutucu çalışan servis değildir.
5. **Derle, kaydet ve sürüm öner.** Tam kaynak sürümünü ve kontrolleri kaydet. Ön yüzü bağımsız derle; yayına alma ayrıca yetkilendirilir.

## Durma koşulları

Odak, okunurluk, sağdan sola sıra veya adres davranışı doğrulanamıyorsa erişilebilirlik uygunluğu iddia etme. Kurulu olmayan ya da erişilemeyen servisi etkin ilan etme.

## Önerilen kabul kontrolleri

- Hedef ekranda desteklenen genişlikleri değiştir ve klavyeyle gezin.
- Sağdan sola seçili dilde düzen ve odak yolunu incele.
- Servise erişilemeyen durumda hedef ekranın gerçek durumu gösterdiğini kontrol et.

Bu dokümantasyon değişikliği yeni bir çalışma zamanı testi veya dağıtım kanıtı değildir.

## Kaynak ve kapsam

- İncelenen `main` commit’i: `20aa8d47751c8384aebddf83b8f27b05b9084687`.
- [Ön yüz sürümü](FRONTEND-RELEASE.md)
- [NextLife](https://github.com/human-centered-computing/nextlife)
