import type { DesignView } from '../module-design.types';

export default {
  "name": "NextArticle",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Article review and publication",
    "purpose": "Manages article versions, evidence-based review, and publication approved by a person.",
    "functions": [
      "Record articles and versions",
      "Link review to evidence",
      "Publish with human approval"
    ],
    "boundary": "Article, review, and publication versions, not raw data or council authority.",
    "handoff": "Link research claims to evidence and a revision. Keep the article a draft unless human review is distinct from publication.",
    "acceptance": "Make the LaTeX and source version reproducible. Never present internal checks as peer review or journal acceptance."
  },
  "tr": {
    "role": "Makale inceleme ve yayını",
    "purpose": "Makalenin sürümlerini, kanıta dayalı incelemesini ve insan onaylı yayınını yönetir.",
    "functions": [
      "Makale ve sürüm kaydı",
      "kanıta bağlı inceleme",
      "insan onaylı yayın."
    ],
    "boundary": "Makale, inceleme ve yayın sürümü; ham veri veya kurul yetkisi değil.",
    "handoff": "Araştırma iddiası kanıta ve sürüme bağlanır; insan inceleme/yayın ayrımı yoksa taslaklaşır.",
    "acceptance": "LaTeX ve kaynak sürümü yeniden üretilebilsin; iç kontrol akran hakemliği veya dergi kabulü olarak gösterilmesin."
  },
  "layout": "timeline",
  "example": {
    "title": "Article and review history",
    "action": "Open article draft",
    "sample": [
      {
        "label": "Article draft",
        "value": "Human Oversight in Workflows"
      },
      {
        "label": "Version",
        "value": "v0.2 LaTeX draft"
      },
      {
        "label": "Review",
        "value": "Awaiting source mapping and human publication approval"
      }
    ]
  },
  "exampleTr": {
    "title": "Makale ve inceleme izi",
    "action": "Makale taslağını aç",
    "sample": [
      {
        "label": "Makale taslağı",
        "value": "İş Akışlarında İnsan Denetimi"
      },
      {
        "label": "Sürüm",
        "value": "v0.2 LaTeX taslağı"
      },
      {
        "label": "İnceleme",
        "value": "Kaynak eşlemesi ve insan yayın onayı bekleniyor"
      }
    ]
  }
} as const satisfies DesignView;
