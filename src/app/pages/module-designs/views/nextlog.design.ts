import type { DesignView } from '../module-design.types';

export default {
  "name": "NextLog",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Activity logging",
    "purpose": "Records when actions were taken and under which authority for later audit.",
    "functions": [
      "Event identification",
      "Minimal event records",
      "Authorized trace export"
    ],
    "boundary": "Records events without validating whether they were correct or beneficial.",
    "handoff": "Route the event trace to technical follow-up. A log entry is not proof of human benefit or evidence of a decision.",
    "acceptance": "Match the source event to its log ID. Keep sensitive text out of logs, and never close a case based on a log alone."
  },
  "tr": {
    "role": "İşlem kayıtları",
    "purpose": "İşlemlerin ne zaman ve hangi yetkiyle yapıldığını denetim için kaydeder.",
    "functions": [
      "Olay kimliği",
      "asgarileştirilmiş kayıt",
      "yetkili iz çıkarımı."
    ],
    "boundary": "Olayın kaydı; olayın doğru veya faydalı olduğunu doğrulamaz.",
    "handoff": "Olay izi teknik takibe gider; logda olay görülmesi insan faydası veya karar kanıtı değildir.",
    "acceptance": "Kaynak olay ile log kimliği eşleşsin; hassas metin loga düşmesin ve log tek başına vaka kapatmasın."
  },
  "layout": "timeline",
  "example": {
    "title": "Review audit events",
    "action": "View event trace",
    "sample": [
      {
        "label": "Event code",
        "value": "DEN-LOG-042"
      },
      {
        "label": "Action",
        "value": "Draft access scope viewed"
      },
      {
        "label": "Context",
        "value": "Simulated workshop workflow"
      }
    ]
  },
  "exampleTr": {
    "title": "Denetim olaylarını inceleyin",
    "action": "Olay izini aç",
    "sample": [
      {
        "label": "Olay kodu",
        "value": "DEN-LOG-042"
      },
      {
        "label": "İşlem",
        "value": "Taslak erişim kapsamı görüntülendi"
      },
      {
        "label": "Bağlam",
        "value": "Kurgusal atölye iş akışı"
      }
    ]
  }
} as const satisfies DesignView;
