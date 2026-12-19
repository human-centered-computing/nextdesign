import type { DesignView } from '../module-design.types';

export default {
  "name": "NextArchive",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "Archive and retention",
    "purpose": "Manages how long records are kept and how they can be retrieved.",
    "functions": [
      "Retention decisions",
      "Authorized archive retrieval",
      "Preservation for appeals and disposal review"
    ],
    "boundary": "Owns the archive lifecycle, not active product records.",
    "handoff": "Follow the retention procedure when the period expires. If an active appeal requires preservation, record a separate lawful preservation decision.",
    "acceptance": "Restore records according to retention and permission rules. Do not permit unauthorized deletion or reopening."
  },
  "tr": {
    "role": "Arşiv ve saklama süreleri",
    "purpose": "Kayıtların ne kadar saklanacağını ve nasıl geri çağrılacağını yönetir.",
    "functions": [
      "Saklama kararı",
      "yetkili arşivden geri çağırma",
      "itiraz koruması ve imha incelemesi."
    ],
    "boundary": "Arşiv yaşam döngüsü; aktif ürün kaydının sahibi değildir.",
    "handoff": "Saklama süresi dolduğunda prosedür işler; aktif itiraz gerekiyorsa hukuka uygun koruma kararı ayrı alınır.",
    "acceptance": "Saklama ve yetki kurallarına göre bir kayıt arşivden geri getirilsin; izinsiz silme veya geri açma olmasın."
  },
  "layout": "timeline",
  "example": {
    "title": "Retention and archive status",
    "action": "Open retention history",
    "sample": [
      {
        "label": "Archive file",
        "value": "DEMO-ARC-008"
      },
      {
        "label": "Retention plan",
        "value": "Simulated 24-month period"
      },
      {
        "label": "Disposal status",
        "value": "On hold pending appeal review"
      }
    ]
  },
  "exampleTr": {
    "title": "Saklama ve arşiv durumu",
    "action": "Saklama geçmişini aç",
    "sample": [
      {
        "label": "Arşiv dosyası",
        "value": "DEN-ARŞ-008"
      },
      {
        "label": "Saklama planı",
        "value": "Kurgusal 24 ay"
      },
      {
        "label": "İmha durumu",
        "value": "İtiraz incelemesi nedeniyle beklemede"
      }
    ]
  }
} as const satisfies DesignView;
