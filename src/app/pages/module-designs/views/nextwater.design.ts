import type { DesignView } from '../module-design.types';

export default {
  "name": "NextWater",
  "kind": "additional",
  "family": "domain-applications",
  "en": {
    "role": "Water and irrigation balance",
    "purpose": "Evaluates water levels and irrigation balance without issuing commands to devices.",
    "functions": [
      "Water availability and balance",
      "Irrigation options",
      "Distinguish measurement errors"
    ],
    "boundary": "Water analysis, not approval for drinking or direct device commands.",
    "handoff": "Authorized non-personal measurements can be added to any work step via NextData.",
    "acceptance": "Show irrigation recommendations, suspected leaks, and measurement errors separately."
  },
  "tr": {
    "role": "Su ve sulama dengesi",
    "purpose": "Su miktarını ve sulama dengesini değerlendirir; cihazlara komut vermez.",
    "functions": [
      "Su varlığı ve denge",
      "Sulama seçeneği",
      "Ölçüm hatası ayırımı."
    ],
    "boundary": "Su analizi; içilebilirlik onayı veya doğrudan cihaz komutu vermez.",
    "handoff": "Kişisel olmayan ve yetkili ölçüm NextData üzerinden herhangi bir iş adımına alınabilir.",
    "acceptance": "Sulama önerisi, olası kaçak ve ölçüm hatası ayrı görünmeli."
  },
  "layout": "compare",
  "example": {
    "title": "Water availability and irrigation balance",
    "action": "Preview water balance",
    "sample": [
      {
        "label": "Tank level",
        "value": "62%"
      },
      {
        "label": "Measurement source",
        "value": "Sample pond, revision r2"
      },
      {
        "label": "Uncertainty",
        "value": "Possible leak, awaiting field confirmation"
      }
    ]
  },
  "exampleTr": {
    "title": "Su varlığı ve sulama dengesi",
    "action": "Su dengesini önizle",
    "sample": [
      {
        "label": "Depo seviyesi",
        "value": "%62"
      },
      {
        "label": "Ölçüm kaynağı",
        "value": "Örnek gölet, revizyon r2"
      },
      {
        "label": "Belirsizlik",
        "value": "Olası kaçak, saha teyidi bekliyor"
      }
    ]
  }
} as const satisfies DesignView;
