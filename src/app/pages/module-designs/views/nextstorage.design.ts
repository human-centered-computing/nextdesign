import type { DesignView } from '../module-design.types';

export default {
  "name": "NextStorage",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "File storage and access",
    "purpose": "Stores versioned files and allows only authorized access.",
    "functions": [
      "Object and revision references",
      "Permission-based uploads and reads",
      "Restore previous versions"
    ],
    "boundary": "Owns file bytes. NextDocs owns the document's meaning in the workflow, and NextArchive owns archival policy.",
    "handoff": "Provide an expiring reference to authorized evidence. Reassess even the summary if access is revoked.",
    "acceptance": "An authorized user must be able to download the same file with the same digest after restart. Block unauthorized access and quarantined files."
  },
  "tr": {
    "role": "Dosya saklama ve erişim",
    "purpose": "Dosyaları sürümleriyle saklar ve yalnızca yetkili erişime açar.",
    "functions": [
      "Nesne ve sürüm referansı",
      "izne bağlı yükleme/okuma",
      "geri alma."
    ],
    "boundary": "Dosya baytları; belgenin iş anlamı NextDocs, arşiv politikası NextArchive.",
    "handoff": "Yetkili kanıta süreli referans üret; erişim kalkarsa özet bile yeniden değerlendirilir.",
    "acceptance": "Yetkili dosyayı yeniden başlatma sonrası aynı özetle indirsin; yetkisiz erişim ve karantinadaki dosya engellensin."
  },
  "layout": "table",
  "example": {
    "title": "File revisions and access",
    "action": "Open revision history",
    "sample": [
      {
        "label": "File",
        "value": "sample-workshop-plan.pdf"
      },
      {
        "label": "Revision",
        "value": "Revision 3 · 284 KB"
      },
      {
        "label": "Access",
        "value": "Limited to the demo unit"
      }
    ]
  },
  "exampleTr": {
    "title": "Dosya sürümleri ve erişim",
    "action": "Sürüm geçmişini aç",
    "sample": [
      {
        "label": "Dosya",
        "value": "atolye-planı-ornek.pdf"
      },
      {
        "label": "Sürüm",
        "value": "Sürüm 3 · 284 KB"
      },
      {
        "label": "Erişim",
        "value": "Deneme birimiyle sınırlı"
      }
    ]
  }
} as const satisfies DesignView;
