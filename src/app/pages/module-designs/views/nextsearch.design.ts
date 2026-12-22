import type { DesignView } from '../module-design.types';

export default {
  "name": "NextSearch",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "Permission-aware search",
    "purpose": "Finds only authorized results, with their sources and versions.",
    "functions": [
      "Permission-based indexing",
      "Show source and revision",
      "Remove results when access ends"
    ],
    "boundary": "The search index is derived. The source module is responsible for the accuracy of the record.",
    "handoff": "A search result only indicates that a record can be found. Recheck access with the source module.",
    "acceptance": "Show the source of authorized results. Do not leak unauthorized documents through titles, snippets, or result counts."
  },
  "tr": {
    "role": "Yetkiye göre arama",
    "purpose": "Yalnızca erişim yetkisi olan sonuçları kaynağı ve sürümüyle bulur.",
    "functions": [
      "İzinli indeksleme",
      "kaynak ve sürüm gösterme",
      "yetki bitince sonucu kaldırma."
    ],
    "boundary": "Arama indeksi türetilmiştir; kayıt doğruluğu kaynak modüle aittir.",
    "handoff": "Arama sonucu yalnız bulunabilirliktir; kaynak sahibinde erişimi yeniden doğrula.",
    "acceptance": "Yetkili sonuçta kaynak gösterilsin; yetkisiz belge başlığı, özeti ve sonuç sayısı üzerinden sızmasın."
  },
  "layout": "queue",
  "example": {
    "title": "Find results and their sources",
    "action": "Open source record",
    "sample": [
      {
        "label": "Search",
        "value": "Workshop room criteria"
      },
      {
        "label": "Result",
        "value": "Demo accessibility checklist"
      },
      {
        "label": "Source",
        "value": "Document repository · Revision 2"
      }
    ]
  },
  "exampleTr": {
    "title": "Kaynağına kadar arayın",
    "action": "Kaynak kaydını aç",
    "sample": [
      {
        "label": "Arama",
        "value": "Atölye salon ölçütleri"
      },
      {
        "label": "Sonuç",
        "value": "Deneme erişilebilirlik kontrol listesi"
      },
      {
        "label": "Kaynak",
        "value": "Belge deposu · Sürüm 2"
      }
    ]
  }
} as const satisfies DesignView;
