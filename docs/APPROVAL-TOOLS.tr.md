# Araçlar: imza isteği

- Araçlar → Belgeyi imzaya gönder, NextApprove formunu Araçlar bölümünün hemen altında açar. Çalışılan sayfa değişmez.
- Araçlar → Belgeyi görüntüle, kullanıcının erişebildiği taraması tamamlanmış NextStorage dosyalarını ada göre arar. PDF, PNG ve JPEG aynı panelde önizlenebilir veya indirilebilir. Önizlemek bir imza isteği oluşturmaz; uygun PDF’ler için isteğe bağlı İmzaya gönder düğmesi formu açar.
- Araçlar → İmza bekleyenler, oturumdaki kişiye atanmış ve sırası gelmiş nitelikli e-imza adımlarının sayısını ve listesini gösterir. Belgeyi panelde önizlemek isteğin durumunu değiştirmez. İmzala, yalnız doğrulama ve cihaz desteği hazırsa açılır; Ayrıntılar bağlantısı aynı kaydı NextApprove’da gösterir.
- NextStorage’daki taraması tamamlanmış PDF’yi seçmek, sürüklemek veya satırdaki İmzaya gönder düğmesini kullanmak aynı dosya sürümünü referans alır. Bilgisayardaki tek bir PDF (en fazla 5 MB) seçilebilir veya bırakılabilir. Form açma ve dosya bırakma istek göndermez.
- Belge sürümü, atanan kişiler ve sıra kontrol edildikten sonra imza isteği NextApprove servisine gönderilir. İsteğin kaydı ve kart imzası ayrı adımlardır.
- Başka bir modül, imzalanacak kesin sürümü önce NextStorage’da PDF olarak yayımlar. Sonra `ApprovalDraftService.openForPdfVersion(objectId, version)` ile aynı formu açabilir. NextApprove sunucusu dosyanın erişimini ve sürümünü yeniden doğrular. Her süreç ekranı ayrıca bu bağlantıyı uygulamalıdır; tasarım ekranları kendiliğinden imzaya bağlanmaz.

Bkz. [Ortak belge aktarımı standardı](DOCUMENT-TRANSFER.tr.md).
