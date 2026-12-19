import type { DesignView } from '../module-design.types';

export default {
  "name": "NextHumanAI",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "AI for human-centered transformation architects",
    "purpose": "Uses authorized agents for analysis and drafting; a person makes the decision.",
    "functions": [
      "Analyze and prepare drafts with authorized AI agents",
      "Show evidence and uncertainty",
      "Prohibit automated decisions"
    ],
    "boundary": "AI assistance report within the NextHuman framework. Humans retain decision authority.",
    "handoff": "Keep AI-assisted assessments as proposals for human review. The system does not sign for NextHuman or an authorized person.",
    "acceptance": "Do not fetch workspace data automatically. List only active providers and do not act automatically on recommendations."
  },
  "tr": {
    "role": "İnsan merkezli dönüşüm mimarı yapay zekâsı",
    "purpose": "Yetkili ajanlarla analiz ve taslak hazırlar; kararı insan verir.",
    "functions": [
      "Yetkili yapay zekâ ajanıyla analiz ve taslak hazırlama",
      "dayanak ve belirsizlik",
      "makine kararı yasağı."
    ],
    "boundary": "AI destek raporu; NextHuman çerçevesi, karar yetkisi insanda.",
    "handoff": "Yapay zekâ destekli insan değerlendirmesini öneri tut; NextHuman veya yetkili insan yerine imza atmaz.",
    "acceptance": "Panel kendiliğinden çalışma alanı verisini çekmesin; yalnız etkin sağlayıcılar listelensin, öneri otomatik işlem yapmasın."
  },
  "layout": "compare",
  "example": {
    "title": "Proposal for human review",
    "action": "View supporting evidence",
    "sample": [
      {
        "label": "Proposal",
        "value": "Use plain language in the application form"
      },
      {
        "label": "Basis",
        "value": "Synthetic use case · impact has not yet been measured"
      },
      {
        "label": "Decision authority",
        "value": "Awaiting authorized human review"
      }
    ]
  },
  "exampleTr": {
    "title": "İnsan incelemesi için öneri",
    "action": "Dayanakları gör",
    "sample": [
      {
        "label": "Öneri",
        "value": "Başvuru formuna sade dil ekle"
      },
      {
        "label": "Dayanak",
        "value": "Kurgusal kullanım senaryosu · etki henüz ölçülmedi"
      },
      {
        "label": "Karar yetkisi",
        "value": "Yetkili insan incelemesi bekleniyor"
      }
    ]
  }
} as const satisfies DesignView;
