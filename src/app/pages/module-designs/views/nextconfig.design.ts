import type { DesignView } from '../module-design.types';

export default {
  "name": "NextConfig",
  "kind": "catalog",
  "family": "identity-and-control",
  "en": {
    "role": "Settings and versions",
    "purpose": "Versions institution and environment settings and supports reverting to earlier settings.",
    "functions": [
      "Version and environment records",
      "Separate defaults from institution settings",
      "Safe rollback"
    ],
    "boundary": "Owns institutional configuration, not product code, primary business records, or authentication.",
    "handoff": "Reassess risk when the active configuration changes. Allow rollback to the previous safe setting.",
    "acceptance": "Roll back a bad settings revision in isolation. Settings for institution A must not affect institution B."
  },
  "tr": {
    "role": "Ayar ve sürüm yönetimi",
    "purpose": "Kurum ve ortam ayarlarını sürümler, gerektiğinde önceki ayara dönmeyi sağlar.",
    "functions": [
      "Sürüm ve ortam kaydı",
      "varsayılan ve kurum ayırımı",
      "güvenli geri dönüş."
    ],
    "boundary": "Kurum yapılandırması; ürün kodu, bilginin asıl alan kaydı veya kimlik doğrulayıcı değil.",
    "handoff": "Yürürlükteki konfigürasyon değişirse riski yeniden değerlendir; önceki güvenli ayara dönülebilsin.",
    "acceptance": "Hatalı ayar sürümü yalıtılmış ortamda geri alınsın; A kurumunun ayarı B kurumunu değiştirmesin."
  },
  "layout": "compare",
  "example": {
    "title": "Compare setting revisions",
    "action": "View revision difference",
    "sample": [
      {
        "label": "Environment",
        "value": "Demo installation"
      },
      {
        "label": "Setting",
        "value": "Search index refresh interval"
      },
      {
        "label": "Revision difference",
        "value": "30 minutes → 60 minutes"
      }
    ]
  },
  "exampleTr": {
    "title": "Ayar sürümlerini karşılaştırın",
    "action": "Sürüm farkını aç",
    "sample": [
      {
        "label": "Ortam",
        "value": "Deneme kurulumu"
      },
      {
        "label": "Ayar",
        "value": "Arama dizini yenileme aralığı"
      },
      {
        "label": "Sürüm farkı",
        "value": "30 dakika → 60 dakika"
      }
    ]
  }
} as const satisfies DesignView;
