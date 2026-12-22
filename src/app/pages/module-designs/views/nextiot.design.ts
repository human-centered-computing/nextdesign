import type { DesignView } from '../module-design.types';

export default {
  "name": "NextIoT",
  "kind": "additional",
  "family": "domain-applications",
  "en": {
    "role": "Device measurement collection",
    "purpose": "Records device measurements together with timestamps and units.",
    "functions": [
      "Ingest device readings",
      "Check calibration and units",
      "Identify late data"
    ],
    "boundary": "Raw telemetry records, not automatic or unrestricted device commands.",
    "handoff": "Pass timestamped measurements with units and revisions to the domain module through NextData.",
    "acceptance": "Distinguish late, duplicate, and missing measurements. Do not issue commands."
  },
  "tr": {
    "role": "Cihaz ölçümlerini toplama",
    "purpose": "Cihazlardan gelen ölçümleri zaman ve birim bilgisiyle kaydeder.",
    "functions": [
      "Cihaz ölçümü alma",
      "Kalibrasyon ve birim kontrolü",
      "Geç veri ayrımı."
    ],
    "boundary": "Ham telemetri kaydı; otomatik ve sınırsız cihaz komutu yok.",
    "handoff": "Zamanı, birimi ve revizyonu olan ölçümü NextData üzerinden alan modülüne verir.",
    "acceptance": "Geç, mükerrer ve eksik ölçüm ayrışsın; komut çıkmasın."
  },
  "layout": "timeline",
  "example": {
    "title": "Measurement stream",
    "action": "Preview measurement trail",
    "sample": [
      {
        "label": "Device",
        "value": "TEST-NEM-07"
      },
      {
        "label": "Reading",
        "value": "62%, calibration r2"
      },
      {
        "label": "Status",
        "value": "Delayed packet recorded separately"
      }
    ]
  },
  "exampleTr": {
    "title": "Ölçüm akışı",
    "action": "Ölçüm izini önizle",
    "sample": [
      {
        "label": "Cihaz",
        "value": "TEST-NEM-07"
      },
      {
        "label": "Ölçüm",
        "value": "%62, kalibrasyon r2"
      },
      {
        "label": "Durum",
        "value": "Gecikmiş paket ayrı kaydedildi"
      }
    ]
  }
} as const satisfies DesignView;
