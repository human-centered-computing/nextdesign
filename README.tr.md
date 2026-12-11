[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

> **Merkezi frontend geliştirme deposu:** NextLife uygulama ekranları `platform/src`, ortak kabuk ve tema stüdyosu `src`, ortak stiller `packages`, bağımsız arayüzler `native` altında geliştirilir. Tek yayın bütün tüketicilere dağıtılır. [Yayın kurulumu](docs/FRONTEND-RELEASE.md).

# NextDesign — Ortak NextLife Angular Tema ve Arayüz Şablonu

[İş akışı ve algoritma](docs/WORKFLOW.tr.md)

> **Durum:** Yerel Angular prototipi ve ortak tema paketi (`@hcc/nextdesign-theme`). Henüz `human-centered-computing/nextdesign` veya `human-centered-computing/nextlife` uzak depolarına birleştirilmemiştir. Yerel `NextConfig` kataloğundan listelenen "Planlanan" modüller dokümantasyon iskelesidir, canlı arka uç servisi değildir.

## Amaç

NextDesign, **NextLife** ekosistemindeki tüm bağımsız modüllerin aynı ortak tema, erişilebilirlik standartları, klavye kısayolları ve çok dilli/RTL düzen üzerinden tutarlı ve kullanıcı dostu bir deneyim sunması için paylaşımlı Angular kabuğu ve tasarım token sistemini sağlar.

## Temel Özellikler

- **Ortak Tema Paketi (`packages/theme/`):** Kanonik CSS değişkenleri (`--nd-*`), mevcut modüllerle uyumlu `--nl-*` takma adları, 4 kurumsal marka önayarı (`nextlife`, `anatolia`, `civic`, `cobalt`), 3 renk/kontrast modu (`light`, `dark`, `high-contrast` WCAG AAA) ve 2 yoğunluk modu (`comfortable`, `compact`).
- **Geliştirilmiş Angular Uygulama Kabuğu (`src/app/nextdesign/layout/`):** Daraltılabilir yan menü (icon-rail), mobil çekmece menü, sabitlenebilir favori modüller, dinamik ekmek kırıntısı (breadcrumb), tüm 46 modülde anlık geçiş sağlayan `Ctrl+K` Komut Paleti ve bildirim paneli.
- **Çok Dillilik ve Arapça RTL Desteği:** Harici JSON sözlükleri (`tr`, `en`, `de`, `ar`), İngilizce yedekleme ve Arapça için otomatik sağdan sola (`dir="rtl"`) mantıksal CSS yerleşimi.
- **Örnek Modül Şablonları (`src/app/pages/`):** Portal Ana Sayfası (`/home`), Canlı Tema Stüdyosu (`/nextdesign`), NextVoice geri bildirim ve üç etkili takip şablonu (`/nextvoice`), NextOrg kurum/birim dizin tablosu (`/nextorg`), NextDeveloper 12 rollü iş akışı (`/nextdeveloper`) ve kanonik modül giriş sayfaları (`/:moduleId`).

## Yerelde Çalıştırma

```bash
npm install
npm start
```

## Docker ile Çalıştırma

```bash
docker compose up -d --build
```

## Test ve Derleme

```bash
npm test -- --watch=false
npm run build
```

## Lisans

**GNU Affero General Public License v3.0 (AGPL-3.0)** ile lisanslanmıştır. Bkz. [LICENSE](LICENSE).

## NextLife entegrasyonu — yerel pilot

Modül, NextLife ortak kabuğunda ve dört dilli arayüzünde `/nextshield` yolundadır. Tarayıcı istekleri `nextshield-api` hedefli RS256 NextID erişim belirteci, yapılandırılan `institution_id` ve tam `nextshield.view` rolünü gerektirir. `NEXTSHIELD_ISSUER`, `NEXTSHIELD_JWKS_URL`, `NEXTSHIELD_INSTITUTION_ID` ayarlanır. Ortak servis anahtarı yalnızca güvenilir NextAI çağrılarında kullanılır; tarayıcıya gönderilmez. Maskeleme, geri yükleme ve silme oturum sahibine bağlıdır. Başka kullanıcı veya servis, oturum anahtarlarını bilse de kullanıcının verilerini geri yükleyemez. [NextConfig dağıtımı](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield). Metin tespiti eksik olabilir; üretim onayı değildir.

PII-Shield arayüz incelemesiyle TXT/CSV/TSV/MD içe aktarma, seçili metni elle maskeleme, yalnızca oturum sahibine açık özel sözlük ve üç adımlı akış eklendi. Kod ve varlıklar kopyalanmadan bağımsız uygulandı. [Referans sürüm](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709). PDF/DOCX/UDF/OCR ve NER planlanmıştır. Sözlük dış modele gönderilmez ve bu arayüzde kalıcı kaydedilmez.

## API doküman portalı ve gizlilik politikası

Modül API ve rehber sürümleri `/nextdeveloper/<modül-kimliği>` altında, örneğin `/nextdeveloper/nextai` adresindedir; `/nextdeveloper/docs` kurum modüllerini listeler. NextRoadmap her modülün dokümanına bağlanır. Portal commit sürümünü, kaynak dil yedeğini, yerel indirmeyi ve yayımlanmamış API bilgisini açıkça gösterir. Örnekleri çalıştırmaz, API yetkisi vermez. NextAI kurum dışı maskelemesi zorunludur; kurum içi maskeleme yönetim ayarıdır. Durdurma, dış erişim ve sınırlar eski yardım uçlarında da uygulanır. [API kullanımı](https://github.com/human-centered-computing/nextai/blob/main/docs/API-USAGE.tr.md).
