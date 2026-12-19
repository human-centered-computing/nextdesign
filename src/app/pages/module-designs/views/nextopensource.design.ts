import type { DesignView } from '../module-design.types';

export default {
  "name": "NextOpenSource",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Open-source and license review",
    "purpose": "Reviews the license, source, and version of open-source components.",
    "functions": [
      "Review components and licenses",
      "Link sources and versions",
      "Choose an alternative or adaptation"
    ],
    "boundary": "Tracks upstream research and adaptations. It does not own the decision or product release.",
    "handoff": "If a component fails sustainability or license review, consider adaptations or options that do not require software.",
    "acceptance": "Verify the source, version, and license trail. Do not count upstream dependency tests as NextLife acceptance tests."
  },
  "tr": {
    "role": "Açık kaynak ve lisans incelemesi",
    "purpose": "Açık kaynak bileşenlerinin lisansını, kaynağını ve sürümünü inceler.",
    "functions": [
      "Bileşen/lisans incelemesi",
      "kaynak ve sürüm bağı",
      "alternatif veya uyarlama kararı."
    ],
    "boundary": "Upstream araştırma/uyarlama kaydı; kararı ve ürün sürümünü tek başına sahiplenmez.",
    "handoff": "Mevcut bileşen sürdürülebilirlik/lisans incelemesinden geçmezse uyarlama ya da yazılımsız seçeneklere dön.",
    "acceptance": "Kaynak, sürüm ve lisans izi doğrulansın; üst bağımlılık testleri NextLife kabulü olarak sayılmasın."
  },
  "layout": "table",
  "example": {
    "title": "Component and license review",
    "action": "Open review card",
    "sample": [
      {
        "label": "Component",
        "value": "Synthetic Document Core 1.2"
      },
      {
        "label": "License review",
        "value": "MIT declaration awaiting source verification"
      },
      {
        "label": "Alternative",
        "value": "Look for an actively maintained equivalent"
      }
    ]
  },
  "exampleTr": {
    "title": "Bileşen ve lisans incelemesi",
    "action": "İnceleme kartını aç",
    "sample": [
      {
        "label": "Bileşen",
        "value": "Kurgusal Belge Çekirdeği 1.2"
      },
      {
        "label": "Lisans incelemesi",
        "value": "MIT beyanı kaynak teyidi bekliyor"
      },
      {
        "label": "Alternatif",
        "value": "Bakımı süren eşdeğer bileşen aranacak"
      }
    ]
  }
} as const satisfies DesignView;
