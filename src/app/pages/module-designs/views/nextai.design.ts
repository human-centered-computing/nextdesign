import type { DesignView } from '../module-design.types';

export default {
  "name": "NextAI",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "AI models and agents",
    "purpose": "Connects approved models and agents for analysis and drafting.",
    "functions": [
      "Authorized summaries and queries",
      "Alternatives and uncertainty",
      "Human editing or rejection"
    ],
    "boundary": "Routes models and reports their operating state. It does not own business, project, or ethics decisions.",
    "handoff": "Keep drafts editable and linked to sources. A person can reject the draft; mistakes return decisions to human review.",
    "acceptance": "Select only active providers. Do not send protected data without filtering or treat recommendations as human decisions."
  },
  "tr": {
    "role": "Yapay zekâ modelleri ve ajanlar",
    "purpose": "Onaylı model ve ajanları bağlar; analiz ve taslak üretimine altyapı sağlar.",
    "functions": [
      "İzinli özet ve soru",
      "alternatif ve belirsizlik",
      "insanın düzenleme veya reddi."
    ],
    "boundary": "Model yönlendirme ve çalışma durumu; iş/proje/etik kararının sahibi değildir.",
    "handoff": "AI taslağı kaynaklı ve düzenlenebilir; kişi reddedebilir, hata varsa işlem kararı insan incelemesine geri döner.",
    "acceptance": "Yalnız aktif sağlayıcı seçilsin; korunan veri filtresiz gönderilmesin; öneri insan kararı sayılmasın."
  },
  "layout": "record",
  "example": {
    "title": "Draft with AI and decide for yourself",
    "action": "Open the editable draft",
    "sample": [
      {
        "label": "Input",
        "value": "Synthetic study-space announcement"
      },
      {
        "label": "Sample output",
        "value": "A two-sentence plain-language announcement draft"
      },
      {
        "label": "Human check",
        "value": "Awaiting review and correction"
      }
    ]
  },
  "exampleTr": {
    "title": "Taslağı yapay zekâyla oluşturun, kararı siz verin",
    "action": "Düzenlenebilir taslağı aç",
    "sample": [
      {
        "label": "Girdi",
        "value": "Kurgusal etüt saatleri duyurusu"
      },
      {
        "label": "Örnek çıktı",
        "value": "İki cümlelik sade duyuru taslağı"
      },
      {
        "label": "İnsan kontrolü",
        "value": "İnceleme ve düzeltme bekliyor"
      }
    ]
  }
} as const satisfies DesignView;
