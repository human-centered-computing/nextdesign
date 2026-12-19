import type { DesignView } from '../module-design.types';

export default {
  "name": "NextCity",
  "kind": "catalog",
  "family": "domain-applications",
  "en": {
    "role": "Routing city needs",
    "purpose": "Routes city needs to the authorized institution and tracks whether residents receive an outcome.",
    "functions": [
      "Route urban needs",
      "Identify the authorized institution's scope",
      "Report the outcome to residents"
    ],
    "boundary": "NextRoadmap holds the official project analysis. This module does not own institutional operations.",
    "handoff": "Without an authorized institution and consent, keep the urban pilot at proposal stage. Do not broadcast residents' complaints indiscriminately.",
    "acceptance": "Keep sources and human review available for synthetic incidents or missing data. Do not open a real city record."
  },
  "tr": {
    "role": "Kentsel ihtiyaçları yönlendirme",
    "purpose": "Kentsel ihtiyacı yetkili kuruma yönlendirir ve sonucun yurttaşa bildirilmesini izler.",
    "functions": [
      "Kentsel ihtiyaç yönlendirmesi",
      "yetkili kurum kapsamı",
      "sonucu yurttaşa bildirme."
    ],
    "boundary": "Alan projesinin kanonik analizi, NextRoadmap; kurumsal operasyon sahibi değildir.",
    "handoff": "Kent alanında yetkili kurum ve rıza yoksa pilot öneride kalır; yurttaş şikâyetini rastgele yayma.",
    "acceptance": "Sentetik olayda veya veri eksikliğinde kaynak ve insan incelemesi açık kalsın; gerçek kent kaydı açılmasın."
  },
  "layout": "queue",
  "example": {
    "title": "Urban needs and authority",
    "action": "Open need card",
    "sample": [
      {
        "label": "Need",
        "value": "Unreadable directional sign on a footpath"
      },
      {
        "label": "Scope",
        "value": "Awaiting confirmation of the authorized maintenance unit and consent"
      },
      {
        "label": "Feedback",
        "value": "Draft notification of review outcome"
      }
    ]
  },
  "exampleTr": {
    "title": "Kentsel ihtiyaç ve yetki",
    "action": "İhtiyaç kartını aç",
    "sample": [
      {
        "label": "İhtiyaç",
        "value": "Yaya yolunda okunaksız yön tabelası"
      },
      {
        "label": "Kapsam",
        "value": "Yetkili bakım birimi teyidi ve rıza bekleniyor"
      },
      {
        "label": "Geri bildirim",
        "value": "İnceleme sonucu bildirim taslağı"
      }
    ]
  }
} as const satisfies DesignView;
