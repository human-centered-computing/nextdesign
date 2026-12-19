import type { DesignView } from '../module-design.types';

export default {
  "name": "NextFlow",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Workflow management",
    "purpose": "Defines each workflow step and the conditions for advancing.",
    "functions": [
      "Events and conditions",
      "Safe waiting states",
      "Retries and human approval gates"
    ],
    "boundary": "Tracks the execution state of a workflow instance. Task and decision ownership stay with the source module.",
    "handoff": "Handle handshakes and time limits. Stop unauthorized transitions and do not skip steps that require human judgment.",
    "acceptance": "Use the correct case revision when retrying a workflow step. Do not mark a failed handoff complete."
  },
  "tr": {
    "role": "İş akışı yönetimi",
    "purpose": "Bir işin hangi adımda ve hangi koşulla ilerleyeceğini yönetir.",
    "functions": [
      "Olay ve koşul",
      "güvenli bekletme",
      "tekrar ve insan onayı kapısı."
    ],
    "boundary": "Süreç örneğinin yürütüm durumu; görev/karar sahipliği kaynak modülde.",
    "handoff": "El sıkışmalarını ve süreleri işlet; yetkisiz geçişte dur, insan kararı gereken adımı otomatik geçme.",
    "acceptance": "Yenilenen akış adımı doğru vaka sürümünü kullansın; başarısız devir tamamlandı görünmesin."
  },
  "layout": "steps",
  "example": {
    "title": "See where a workflow is waiting",
    "action": "Preview the workflow",
    "sample": [
      {
        "label": "Incoming event",
        "value": "Announcement draft is ready"
      },
      {
        "label": "Reason for waiting",
        "value": "Content owner review"
      },
      {
        "label": "Next step",
        "value": "Announce after the human decision"
      }
    ]
  },
  "exampleTr": {
    "title": "Akışın nerede beklediğini görün",
    "action": "Akış önizlemesini aç",
    "sample": [
      {
        "label": "Gelen olay",
        "value": "Duyuru taslağı hazır"
      },
      {
        "label": "Bekleme nedeni",
        "value": "İçerik sahibi değerlendirmesi"
      },
      {
        "label": "Sonraki adım",
        "value": "İnsan kararı sonrası duyuru"
      }
    ]
  }
} as const satisfies DesignView;
