import type { DesignView } from '../module-design.types';

export default {
  "name": "NextCatalog",
  "kind": "catalog",
  "family": "identity-and-control",
  "en": {
    "role": "Module and capability directory",
    "purpose": "Lists what each module can do, who owns it, and what it depends on.",
    "functions": [
      "Catalog capabilities and products",
      "Identify owners and dependencies",
      "Retire outdated entries"
    ],
    "boundary": "Installation reference, not the NextDesign menu catalog or live service status.",
    "handoff": "Link each discovered product to an authorized source. Match duplicate definitions without adding duplicate menu entries.",
    "acceptance": "Distinguish files, cards, and installations. Do not count aliases twice, and show the source of each status."
  },
  "tr": {
    "role": "Modül ve yetenek dizini",
    "purpose": "Hangi modülün ne yapabildiğini, sahibini ve bağımlılıklarını listeler.",
    "functions": [
      "Yetenek/ürün dizini",
      "sahip ve bağımlılık",
      "eski kaydı devreden çıkarma."
    ],
    "boundary": "Kurulum referansı; NextDesign menü kataloğu veya gerçek servis durumu değil.",
    "handoff": "Bulunan ürün, yetkili kaynağa bağlanır; mükerrer tanımı menü çoğaltmadan eşleştir.",
    "acceptance": "Dosya/kart/kurulum ayrımı yapılabilsin; takma adlar çift sayılmasın ve durum kaynağı gösterilsin."
  },
  "layout": "table",
  "example": {
    "title": "Capabilities and owners",
    "action": "Open capability card",
    "sample": [
      {
        "label": "Capability",
        "value": "Document classification preview"
      },
      {
        "label": "Owner and dependency",
        "value": "Documentation team · NextDocs"
      },
      {
        "label": "Lifecycle",
        "value": "Old catalog card proposed for retirement"
      }
    ]
  },
  "exampleTr": {
    "title": "Yetenekler ve sahipleri",
    "action": "Yetenek kartını aç",
    "sample": [
      {
        "label": "Yetenek",
        "value": "Belge sınıflandırma önizlemesi"
      },
      {
        "label": "Sahip ve bağımlılık",
        "value": "Dokümantasyon ekibi · NextDocs"
      },
      {
        "label": "Yaşam döngüsü",
        "value": "Eski katalog kartı emekli adayı"
      }
    ]
  }
} as const satisfies DesignView;
