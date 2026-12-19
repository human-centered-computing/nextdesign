import type { DesignView } from '../module-design.types';

export default {
  "name": "NextData",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "Data sources and quality",
    "purpose": "Tracks data provenance, units, and quality and distinguishes data that may be shared.",
    "functions": [
      "Map sources and units",
      "Flag quality issues and missing values",
      "Share only the minimum necessary measurement"
    ],
    "boundary": "Owns data definitions and governance. Domain records and raw content stay in the source system.",
    "handoff": "If the measurement source, unit, or time range does not match, do not pass the data to NextResult as verified.",
    "acceptance": "Remove datasets with revoked consent from search and new exports. Keep the source version visible."
  },
  "tr": {
    "role": "Veri kaynakları ve kalite",
    "purpose": "Verinin kaynağını, birimini ve kalitesini kaydeder; paylaşılabilecek veriyi ayırır.",
    "functions": [
      "Kaynak ve birim eşleme",
      "kalite ve eksik değer işaretleme",
      "asgari paylaşılabilir ölçüm."
    ],
    "boundary": "Veri tanımı/yönetişimi; alan kayıtları ve ham içerik kendini üreten sistemde.",
    "handoff": "Ölçümde kaynak, birim ve zaman aralığı uyuşmazsa NextResult’a doğrulanmış veri geçmez.",
    "acceptance": "Kullanım izni geri çekilen veri kümesi arama ve yeni dışa aktarımlardan düşsün; kaynağın sürümü görünür kalsın."
  },
  "layout": "table",
  "example": {
    "title": "Data sources and quality",
    "action": "Open quality report",
    "sample": [
      {
        "label": "Dataset",
        "value": "Simulated room capacity"
      },
      {
        "label": "Unit of measure",
        "value": "People"
      },
      {
        "label": "Quality note",
        "value": "Capacity missing in 2 of 12 rows"
      }
    ]
  },
  "exampleTr": {
    "title": "Verinin kaynağı ve kalitesi",
    "action": "Kalite raporunu aç",
    "sample": [
      {
        "label": "Veri kümesi",
        "value": "Kurgusal salon kapasitesi"
      },
      {
        "label": "Ölçü birimi",
        "value": "Kişi"
      },
      {
        "label": "Kalite notu",
        "value": "12 satırdan 2’sinde kapasite eksik"
      }
    ]
  }
} as const satisfies DesignView;
