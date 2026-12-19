import type { DesignView } from '../module-design.types';

export default {
  "name": "NextLawyer",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "Routing matters for legal review",
    "purpose": "Prepares legal matters for expert review without replacing expert judgment.",
    "functions": [
      "Refer matters for expert legal review",
      "Define scope and human oversight",
      "Confirm applicability"
    ],
    "boundary": "Legal analysis notes, not formal actions or professional decisions.",
    "handoff": "Refer legal matters to qualified human specialists. A model recommendation grants no legal authority and makes no legal decision.",
    "acceptance": "Identify the source and jurisdiction. Do not present drafts as professional advice or use them to initiate legal action automatically."
  },
  "tr": {
    "role": "Hukuki incelemeye yönlendirme",
    "purpose": "Hukuki konuyu uzman incelemesine hazırlar; uzman kararı yerine geçmez.",
    "functions": [
      "Uzman hukuk incelemesi için yönlendirme",
      "kapsam ve insan denetimi",
      "uygulanabilirliği teyit."
    ],
    "boundary": "Yasal analiz notu; resmi işlem ve profesyonel karar değildir.",
    "handoff": "Hukuki yönlendirme insan uzmana gider; model önerisi hukuki yetki veya karar oluşturmaz.",
    "acceptance": "Kaynak ve yargı alanı belirtilsin; taslak profesyonel görüş veya otomatik hukuki işlem sayılmasın."
  },
  "layout": "queue",
  "example": {
    "title": "Expert review note",
    "action": "Open review note",
    "sample": [
      {
        "label": "Topic",
        "value": "Synthetic document retention process"
      },
      {
        "label": "Scope",
        "value": "Draft text review, not a legal decision"
      },
      {
        "label": "Referral",
        "value": "Awaiting review by an authorized legal specialist"
      }
    ]
  },
  "exampleTr": {
    "title": "Uzman inceleme notu",
    "action": "İnceleme notunu aç",
    "sample": [
      {
        "label": "Konu",
        "value": "Kurgusal belge saklama süreci"
      },
      {
        "label": "Kapsam",
        "value": "Metin inceleme taslağı; hukuki karar değil"
      },
      {
        "label": "Yönlendirme",
        "value": "Yetkili hukuk uzmanı değerlendirmesi bekleniyor"
      }
    ]
  }
} as const satisfies DesignView;
