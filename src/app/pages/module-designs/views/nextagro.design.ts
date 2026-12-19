import type { DesignView } from '../module-design.types';

export default {
  "name": "NextAgro",
  "kind": "additional",
  "family": "domain-applications",
  "en": {
    "role": "Measurement-based agricultural decisions",
    "purpose": "Uses field measurements to propose agricultural options for specialist review.",
    "functions": [
      "Capture field needs",
      "Measurement-based options",
      "Expert review"
    ],
    "boundary": "Agricultural work notes, not automatic field commands.",
    "handoff": "Measurements go through NextData; recommendations go to a field specialist for review.",
    "acceptance": "Keep raw measurements, recommendations, and human-verified results distinct."
  },
  "tr": {
    "role": "Tarımda ölçüme dayalı karar",
    "purpose": "Saha ölçümlerinden tarımsal seçenekler üretir ve uzmana sunar.",
    "functions": [
      "Saha ihtiyacını alma",
      "Ölçüme dayalı seçenek",
      "Uzman incelemesi."
    ],
    "boundary": "Tarım çalışma notu; otomatik saha komutu vermez.",
    "handoff": "Ölçümler NextData üzerinden, öneriler saha uzmanının incelemesine gider.",
    "acceptance": "Ham ölçüm, öneri ve insan tarafından doğrulanmış sonuç birbirine karışmasın."
  },
  "layout": "record",
  "example": {
    "title": "Field review case",
    "action": "Preview field record",
    "sample": [
      {
        "label": "Site",
        "value": "Section 2 of the sample greenhouse"
      },
      {
        "label": "Observation",
        "value": "Uneven moisture distribution"
      },
      {
        "label": "Next step",
        "value": "Send measurements to the field specialist"
      }
    ]
  },
  "exampleTr": {
    "title": "Saha inceleme dosyası",
    "action": "Saha kaydını önizle",
    "sample": [
      {
        "label": "Saha",
        "value": "Örnek serada 2. bölme"
      },
      {
        "label": "Gözlem",
        "value": "Düzensiz nem dağılımı"
      },
      {
        "label": "Sonraki adım",
        "value": "Saha uzmanına ölçüm ilet"
      }
    ]
  }
} as const satisfies DesignView;
