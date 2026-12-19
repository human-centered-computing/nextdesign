import type { DesignView } from '../module-design.types';

export default {
  "name": "NextEnergy",
  "kind": "additional",
  "family": "domain-applications",
  "en": {
    "role": "Energy production and consumption",
    "purpose": "Compares energy production and consumption while separating forecasts from measurements.",
    "functions": [
      "Compare generation and consumption",
      "Check units",
      "Forecast uncertainty"
    ],
    "boundary": "Energy analysis, not grid or device control.",
    "handoff": "Show the meter and inverter sources with valid units. Leave the decision to a person.",
    "acceptance": "Keep measurements and forecasts separate. Do not interpret missing meter data as zero."
  },
  "tr": {
    "role": "Enerji üretimi ve tüketimi",
    "purpose": "Enerji üretimini ve tüketimini karşılaştırır; tahmini gerçek ölçümden ayırır.",
    "functions": [
      "Üretim ve tüketimi karşılaştırma",
      "Ölçüm birimi kontrolü",
      "Tahmin belirsizliği."
    ],
    "boundary": "Enerji analizi; şebeke veya cihaz kontrolü yapmaz.",
    "handoff": "Geçerli birimli sayaç ve inverter kaynağını gösterir; karar insanda kalır.",
    "acceptance": "Ölçüm ve tahmin ayrı kalsın; eksik sayaç verisi sıfır sayılmasın."
  },
  "layout": "compare",
  "example": {
    "title": "Energy balance",
    "action": "Preview balance",
    "sample": [
      {
        "label": "Measured generation",
        "value": "18 kWh"
      },
      {
        "label": "Measured consumption",
        "value": "14 kWh"
      },
      {
        "label": "Forecast",
        "value": "Tomorrow: 13–20 kWh"
      }
    ]
  },
  "exampleTr": {
    "title": "Enerji dengesi",
    "action": "Dengeyi önizle",
    "sample": [
      {
        "label": "Ölçülen üretim",
        "value": "18 kWh"
      },
      {
        "label": "Ölçülen tüketim",
        "value": "14 kWh"
      },
      {
        "label": "Tahmin",
        "value": "Yarın 13–20 kWh"
      }
    ]
  }
} as const satisfies DesignView;
