import type { DesignView } from '../module-design.types';

export default {
  "name": "NextAudit",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Independent audit and follow-up",
    "purpose": "Independently examines decisions and actions and tracks audit findings.",
    "functions": [
      "Sampling and scope",
      "Independent decision trail",
      "Return findings and follow up"
    ],
    "boundary": "Keeps audit findings and the control trail. It does not manage raw source records.",
    "handoff": "Review the decision trail using an independent sample. Return systemic findings to their owner without taking over the case.",
    "acceptance": "Distinguish the event trail from the audit finding. Limit auditor access to authorized evidence and keep corrections open."
  },
  "tr": {
    "role": "Bağımsız denetim ve takip",
    "purpose": "Kararları ve işlemleri bağımsız olarak inceler ve bulguları takibe alır.",
    "functions": [
      "Örnekleme ve kapsam",
      "bağımsız karar izi",
      "bulgu iadesi ve takip."
    ],
    "boundary": "Denetim bulgusu ve kontrol izi; ham alan kayıtlarını yönetmez.",
    "handoff": "Bağımsız örnek üzerinden karar izini kontrol et; sistemsel bulguyu sahibine iade et, vakayı elinden alma.",
    "acceptance": "Olay izi ile denetim bulgusu ayrışsın; denetçi kanıta yetkisi ölçüsünde erişsin ve düzeltme açık kalsın."
  },
  "layout": "table",
  "example": {
    "title": "Independently review the basis for a decision",
    "action": "Open the audit card",
    "sample": [
      {
        "label": "Review",
        "value": "Version record before approval"
      },
      {
        "label": "Expected evidence",
        "value": "Version matches the decision"
      },
      {
        "label": "Sample finding",
        "value": "Evidence of the match is missing"
      }
    ]
  },
  "exampleTr": {
    "title": "Kararın dayanağını bağımsız inceleyin",
    "action": "Denetim kartını aç",
    "sample": [
      {
        "label": "İnceleme",
        "value": "Onay öncesi sürüm kaydı"
      },
      {
        "label": "Beklenen kanıt",
        "value": "Sürüm ve karar eşleşmesi"
      },
      {
        "label": "Örnek bulgu",
        "value": "Eşleşme kanıtı henüz eklenmedi"
      }
    ]
  }
} as const satisfies DesignView;
