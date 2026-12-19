import type { DesignView } from '../module-design.types';

export default {
  "name": "NextRoadmap",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Analysis and roadmap",
    "purpose": "Keeps analysis, priorities, supporting grounds, and acceptance criteria in one place.",
    "functions": [
      "Canonical problem and acceptance criteria",
      "Version assumptions and counterevidence",
      "Reopen the plan"
    ],
    "boundary": "The authoritative analysis index for project work. It is not the workflow engine.",
    "handoff": "Link reasoning and counterevidence in the analysis. Do not rely on an earlier approval if a change affects implementation.",
    "acceptance": "Distinguish proposals, accepted analyses, and current releases. Make the evidence behind each decision accessible."
  },
  "tr": {
    "role": "Analiz ve yol haritası",
    "purpose": "Analizi, öncelikleri, dayanakları ve kabul ölçütlerini tek yerde tutar.",
    "functions": [
      "Kanonik problem ve kabul ölçütü",
      "varsayım/karşı kanıt sürümleme",
      "planı yeniden açma."
    ],
    "boundary": "Projeye ait tek yetkili analiz dizini; çalışma zamanı iş motoru değildir.",
    "handoff": "Kanonik analizde gerekçe ve karşı kanıt ilişkilendirilir; değişiklik uygulamayı etkilerse eski onaya dayanma.",
    "acceptance": "Öneri, kabul edilen analiz ve yürürlükteki sürüm ayırt edilsin; kararın kaynak kanıtı açılabilsin."
  },
  "layout": "timeline",
  "example": {
    "title": "Track decisions and priorities",
    "action": "Open the roadmap",
    "sample": [
      {
        "label": "Work",
        "value": "Library access workflow"
      },
      {
        "label": "Analysis version",
        "value": "Draft 0.2"
      },
      {
        "label": "Decision point",
        "value": "Department review"
      }
    ]
  },
  "exampleTr": {
    "title": "Kararları ve öncelikleri takip edin",
    "action": "Yol haritasını aç",
    "sample": [
      {
        "label": "Çalışma",
        "value": "Kütüphane erişim akışı"
      },
      {
        "label": "Analiz sürümü",
        "value": "Taslak 0.2"
      },
      {
        "label": "Karar kapısı",
        "value": "İş birimi değerlendirmesi"
      }
    ]
  }
} as const satisfies DesignView;
