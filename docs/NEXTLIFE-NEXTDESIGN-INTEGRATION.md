# NextLife ↔ NextDesign Tema & Portal Entegrasyon Kılavuzu

Bu belge, **NextLife** portalının (`https://nextlife.harran.edu.tr/home`) hem gerçek Harran operasyonel servis sözleşmeleriyle çalışmasını hem de **tema yapılarını bağımsız `nextdesign` modülünden dinamik olarak tüketmesini** açıklar.

> **Bağımsızlık İlkesi (HCC Policies):** Ürün depoları birbirinden bağımsızdır. NextLife (ve diğer tüm HCC modülleri), NextDesign kaynak koduna doğrudan bağımlılık kurmadan yalnızca standart HTTP tema sözleşmesi (`/api/nextdesign/theme`, `/api/nextdesign/theme.css`) veya `@hcc/nextdesign-theme` paketi üzerinden tema devralır.

---

## 1. NextDesign Tema Sağlayıcı Sözleşmesi

`hcc-nextdesign-ui` (Nginx `:80`) iki kanonik tema uç noktası sunar:

| Uç Nokta | İçerik Tipi | Amaç |
| --- | --- | --- |
| `GET /api/nextdesign/theme` | `application/json; charset=utf-8` | Sürüm bilgili tema manifesti (`defaults`, `cssVariables`, `brandPresets`, `stylesheetUrl`) |
| `GET /api/nextdesign/theme.css` | `text/css; charset=utf-8` | Doğrudan `<link rel="stylesheet">` ile eklenebilen CSS custom property paketi |
| `GET /health` | `application/json; charset=utf-8` | Sağlık kontrolü ve `themeApi` keşif alanı |

Her iki tema uç noktası `Cache-Control: no-store`, `X-NextDesign-Theme-Provider: nextdesign` ve `Access-Control-Allow-Origin: *` başlıklarıyla servis edilir.

---

## 2. `runtime-config.json` Yapılandırması

Portal açılışında `NextLifePortalApiService.bootstrap()` önce `assets/runtime-config.json` dosyasını okur:

```json
{
  "appName": "NextLife",
  "apiBaseUrl": "/api",
  "portalHomeUrl": "https://nextlife.harran.edu.tr/home",
  "auth": {
    "url": "https://nextid.harran.edu.tr",
    "realm": "harranuniversity",
    "clientId": "nextlife-web"
  },
  "theme": {
    "provider": "nextdesign",
    "moduleUrl": "https://nextlife.harran.edu.tr/nextdesign",
    "manifestUrl": "/api/nextdesign/theme",
    "stylesheetUrl": "/api/nextdesign/theme.css",
    "fallbackManifestUrl": "assets/nextdesign/theme-manifest.json"
  }
}
```

### Yükleme ve Öncelik Sırası (`ThemeService.syncFromNextDesign`)

1. **Birincil kaynak (`nextdesign-api`):** `runtime-config.json → theme.manifestUrl` (`/api/nextdesign/theme`) sorgulanır.
2. **Yedek kaynak (`local-manifest`):** Ağ geçidi erişilemezse `theme.fallbackManifestUrl` (`assets/nextdesign/theme-manifest.json`) okunur.
3. **Güvenli CSS enjeksiyonu:** Yalnızca `--nd-*` desenine uyan CSS değişkenleri `<style id="nd-nextdesign-remote-theme">` etiketiyle `:root` kapsamına eklenir.
4. **Kullanıcı tercihi koruması:** Kullanıcının tarayıcıda (`localStorage`) kayıtlı kendi tema özelleştirmesi varsa manifestin `defaults` bloğu kullanıcının seçimini ezmez; ilk açılışta ise kurumsal NextDesign varsayılanları otomatik uygulanır.

---

## 3. Harran NextLife Ağ Geçidi (`nextlife.conf`) Proxy Örneği

Harran `nextlife.harran.edu.tr` Nginx ağ geçidine aşağıdaki iki `location` bloğu eklendiğinde tüm portallar ve alt modüller temayı canlı olarak NextDesign konteynerinden alır:

```nginx
location = /api/nextdesign/theme {
    proxy_pass http://hcc-nextlife-ui:80/api/nextdesign/theme;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
}

location = /api/nextdesign/theme.css {
    proxy_pass http://hcc-nextlife-ui:80/api/nextdesign/theme.css;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

---

## 4. NextLife Portal İşlevleri ve Gerçek API Sözleşmeleri

`NextLifePortalApiService`, Harran `nextconfig/harran.edu.tr/NextLife` yapılandırmasındaki gerçek uç noktaları `Authorization: Bearer <token>` başlığıyla tüketir:

- **Canlı Modül Kayıt Defteri:** `GET /api/modules` → sağlıklı/çevrimdışı modül listesini `ModuleCatalogService` ile senkronize eder.
- **Operasyonel Özetler:**
  - `GET /api/nextrole/summary` → Modül ve yetki sayıları
  - `GET /api/nextlog/dashboard/summary` → Denetim kaydı toplamı
  - `GET /api/nextsupport/dashboard` → Açık destek talebi / SLA durumu
  - `GET /api/nextorg/units` → Kurumsal birim sayısı
  - `GET /api/nextvoice/feedback` → Geri bildirim kayıt sayısı
- **Kimlik Doğrulama (NextID OIDC PKCE S256):** `AuthSessionService.buildOidcAuthorizeUrl()` gerçek RFC 7636 `code_verifier` ve SHA-256 `code_challenge` üretir.

### Şeffaflık ve Çevrimdışı Geri Dönüş (Fallback)

Bağımsız geliştirme/önizleme ortamında Harran ağ geçidi ve arka uç konteynerleri çalışmıyorsa, arayüz bu durumu gizlemez:
- Operasyonel bölümde **`Yerel Önizleme`** etiketi gösterilir (canlı veri geldiğinde otomatik **`Canlı API`** olur).
- Tema bölümünde aktif kaynak (`NextDesign API Aktif` / `Yerel Manifest` / `Yerleşik Varsayılan`), uç nokta adresi ve sürüm numarası (`v1.0.0`) açıkça gösterilir.


## Merkezi frontend geçişi (2026-12-03)

`src/` yeni ortak kabuk ve tema stüdyosunu, `platform/src/` NextLife’tan taşınan gerçek uygulama ekranlarını, `native/` NextDeveloper, NextContribution ve NextLedger bağımsız ekranlarını içerir. Ekran değişiklikleri bu depoda yapılır. `nextlife/frontend` geçiş arşividir; yeni Docker imajı buradan derlenmez.

Angular 21 sürümü, mevcut servis entegrasyonlarıyla uyum için korunmuştur. Oturum ve token yenileme, platformdaki `keycloak-js` adaptörünü kullanır. Yerel rol seçimi yetki vermez. Backend her isteği ayrıca yetkilendirir.

Tema stüdyosundaki tercihler kişisel tarayıcı ayarıdır. Kurumsal değişiklik, `public/assets/nextdesign/theme-manifest.json` ve ilgili tema kaynakları güncellenip yeni imaj yayınlandığında dağıtılır. JSON tema uç noktası dosya tabanlıdır; ortak tema yazma servisi değildir. Açık sekmeler yeni temayı yeniden yüklemede veya tema senkronizasyonunda alır.

Bütün ekran değişiklikleri test, sürümlü OCI imajı ve dağıtım gerektirir. Native ürünlerin işlevleri korunmuştur; ortak tokenları tüketirler, kabuk HTML düzenlerinin tümü henüz Angular bileşenine dönüştürülmemiştir.

### Canonical Angular source and release boundaries

- `angular.json` selects the app entry under `src/`; the shared application services and UI are under `platform/src/app/`. The public landing component under `platform/src/features/landing/` uses the same canonical services through `@platform` imports. Do not add parallel authentication, locale or language-picker implementations for landing.
- `native/`, `Dockerfile.native` and the Forgejo integration ship separate browser surfaces that use the shared design. Moving or retiring them is a release migration, not an Angular cleanup.
- `public/assets/developer-docs/` is a published, indexed snapshot. A source document and its published copy, or identical documents indexed for different modules, are not interchangeable without migrating the corresponding URLs.
- `public/assets/nextdesign/menu-hints.json` is generated by `npm run design:assets` from the tracked menu-hint source. Do not commit it or replace the source with a local generated file. The production build regenerates it.
