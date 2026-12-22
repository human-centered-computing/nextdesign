import type { DesignView } from '../module-design.types';

export default {
  "name": "NextGeo",
  "kind": "additional",
  "family": "domain-applications",
  "en": {
    "role": "Spatial data and maps",
    "purpose": "Displays spatial layers with sources but does not determine property rights.",
    "functions": [
      "Select spatial layers",
      "Coordinate provenance",
      "Restricted-layer warning"
    ],
    "boundary": "Map context, not a deed or proof of ownership.",
    "handoff": "Link an authorized equivalent with a known source to the project without sharing the restricted layer.",
    "acceptance": "Show the source and coordinate system. Keep unauthorized layers hidden."
  },
  "tr": {
    "role": "Mekânsal veri ve haritalar",
    "purpose": "Mekânsal katmanları kaynaklarıyla gösterir; mülkiyet hakkı belirlemez.",
    "functions": [
      "Mekânsal katman seçimi",
      "Koordinat kökeni",
      "Kısıtlı katman uyarısı."
    ],
    "boundary": "Harita bağlamı; tapu veya mülkiyet kanıtı değildir.",
    "handoff": "Yetkili ve kaynağı belli muadili projeye bağlar; kısıtlı katmanı paylaşmaz.",
    "acceptance": "Kaynak ve koordinat sistemi görünür olsun; yetkisiz katman saklı kalsın."
  },
  "layout": "table",
  "example": {
    "title": "Layers and sources",
    "action": "Preview layer",
    "sample": [
      {
        "label": "Layer",
        "value": "Synthetic irrigation area"
      },
      {
        "label": "Coordinates",
        "value": "Local test 12, 34"
      },
      {
        "label": "Sharing",
        "value": "Internal only"
      }
    ]
  },
  "exampleTr": {
    "title": "Katman ve kaynak görünümü",
    "action": "Katmanı önizle",
    "sample": [
      {
        "label": "Katman",
        "value": "Sentetik sulama alanı"
      },
      {
        "label": "Koordinat",
        "value": "Yerel test 12, 34"
      },
      {
        "label": "Paylaşım",
        "value": "Sadece kurum içi"
      }
    ]
  }
} as const satisfies DesignView;
