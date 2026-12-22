import type { DesignView } from '../module-design.types';

export default {
  "name": "NextReport",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Source-backed reporting",
    "purpose": "Reports plans, work done, and measured impact separately, with sources.",
    "functions": [
      "Source-linked reporting",
      "Separate plan, execution, and impact",
      "Distribution with privacy controls"
    ],
    "boundary": "Keeps publication records for reports. It does not replace the owners of measurements or source data.",
    "handoff": "Report delivery, impact, and uncertainty separately. Do not share data externally without authorization.",
    "acceptance": "Show the metric denominator, date range, and source. Exclude out-of-scope records."
  },
  "tr": {
    "role": "Kaynaklı raporlama",
    "purpose": "Planı, yapılan işi ve ölçülen etkiyi kaynaklarıyla ayrı ayrı raporlar.",
    "functions": [
      "Kaynaklı rapor",
      "plan/uygulama/etki ayrımı",
      "gizlilik kontrollü dağıtım."
    ],
    "boundary": "Rapor yayın kaydı; ölçüm ve kaynak veri sahibini ikame etmez.",
    "handoff": "Teslim, etki, belirsizlik ayrı raporlanır; tarafsız veri yetkisiz dış paylaşılmaz.",
    "acceptance": "Raporda ölçütün paydası, tarih aralığı ve veri kaynağı görünür olsun; kapsam dışı kayıtlar dahil olmasın."
  },
  "layout": "table",
  "example": {
    "title": "Separate delivery, impact, and evidence gaps",
    "action": "Preview the report",
    "sample": [
      {
        "label": "Deliverable",
        "value": "Announcement prototype"
      },
      {
        "label": "Human impact",
        "value": "Not measured yet"
      },
      {
        "label": "Evidence gap",
        "value": "Usability test record"
      }
    ]
  },
  "exampleTr": {
    "title": "Teslimatı, etkiyi ve eksikleri ayırın",
    "action": "Rapor önizlemesini aç",
    "sample": [
      {
        "label": "Teslimat",
        "value": "Duyuru prototipi"
      },
      {
        "label": "İnsan etkisi",
        "value": "Henüz ölçülmedi"
      },
      {
        "label": "Eksik kanıt",
        "value": "Kullanılabilirlik testi kaydı"
      }
    ]
  }
} as const satisfies DesignView;
