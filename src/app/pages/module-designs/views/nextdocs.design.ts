import type { DesignView } from '../module-design.types';

export default {
  "name": "NextDocs",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "Document drafting and versioning",
    "purpose": "Manages document drafts, versions, and review.",
    "functions": [
      "Document drafts and revisions",
      "Review and access",
      "Evidence-based updates"
    ],
    "boundary": "Owns the editorial lifecycle; the raw object stays in NextStorage.",
    "handoff": "If the document revision changes, revisit the approval and the outcome claim based on it.",
    "acceptance": "Distinguish the document revision, file version, and approved copy. Prevent publication of an outdated revision."
  },
  "tr": {
    "role": "Belge hazırlama ve sürümleme",
    "purpose": "Belgelerin taslağını, sürümlerini ve inceleme sürecini yönetir.",
    "functions": [
      "Belge taslağı ve sürümü",
      "inceleme ve erişim",
      "kanıta bağlı güncelleme."
    ],
    "boundary": "Belgenin editoryal yaşam döngüsü; ham nesne NextStorage’da.",
    "handoff": "Belge revizyonu değiştiğinde ona dayanan onayı ve sonuç iddiasını yeniden incele.",
    "acceptance": "Belge revizyonu, dosya sürümü ve onaylı kopya ayrışsın; eski revizyon yayıma geçmesin."
  },
  "layout": "compare",
  "example": {
    "title": "Review the draft and changes",
    "action": "Compare changes",
    "sample": [
      {
        "label": "Document",
        "value": "Demo workshop layout"
      },
      {
        "label": "Revision under review",
        "value": "Draft 04"
      },
      {
        "label": "Latest change",
        "value": "Added a quiet work area"
      }
    ]
  },
  "exampleTr": {
    "title": "Taslağı ve değişiklikleri inceleyin",
    "action": "Değişiklikleri karşılaştır",
    "sample": [
      {
        "label": "Belge",
        "value": "Deneme atölye düzeni"
      },
      {
        "label": "İncelenen sürüm",
        "value": "Taslak 04"
      },
      {
        "label": "Son değişiklik",
        "value": "Sessiz çalışma bölgesi eklendi"
      }
    ]
  }
} as const satisfies DesignView;
