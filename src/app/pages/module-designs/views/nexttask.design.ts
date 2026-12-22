import type { DesignView } from '../module-design.types';

export default {
  "name": "NextTask",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Task and delivery tracking",
    "purpose": "Tracks assignments, their owners, delivery criteria, and how to reopen them.",
    "functions": [
      "Time-bound work and owner",
      "Acceptance check",
      "Reopen or escalate"
    ],
    "boundary": "Keeps task and follow-up records. Decision ownership comes from the source module.",
    "handoff": "Carry out short tasks with an owner and acceptance criteria. A task does not confer project authority.",
    "acceptance": "Link a task reassignment to the person who accepts it. Completing a task must not automatically close the human impact assessment."
  },
  "tr": {
    "role": "Görev ve teslim takibi",
    "purpose": "Atanan işi sorumlusu, teslim ölçütü ve yeniden açma yoluyla izler.",
    "functions": [
      "Süreli iş ve sorumlu",
      "kabul kontrolü",
      "tekrar açma veya eskalasyon."
    ],
    "boundary": "Görev ve takip kaydı; kararın kime ait olduğunu kaynaktan devralır.",
    "handoff": "Sorumlu ve kabul ölçütü olan kısa işi yürüt; tekil görevden proje yetkisi doğmaz.",
    "acceptance": "Görev değişimi devri kabul eden kişiye bağlansın; görev tamamlamak insan etkisi değerlendirmesini otomatik kapatmasın."
  },
  "layout": "queue",
  "example": {
    "title": "See assigned work and delivery criteria",
    "action": "Open the task card",
    "sample": [
      {
        "label": "Work",
        "value": "Review the announcement prototype copy"
      },
      {
        "label": "Assigned role",
        "value": "Content reviewer"
      },
      {
        "label": "Completion criterion",
        "value": "Hours and access instructions are clear"
      }
    ]
  },
  "exampleTr": {
    "title": "Atanan işi ve teslim ölçütünü görün",
    "action": "Görev kartını aç",
    "sample": [
      {
        "label": "İş",
        "value": "Duyuru prototipi metinlerini gözden geçir"
      },
      {
        "label": "Atanan rol",
        "value": "İçerik inceleyicisi"
      },
      {
        "label": "Tamamlanma ölçütü",
        "value": "Saat ve erişim bilgileri açık"
      }
    ]
  }
} as const satisfies DesignView;
