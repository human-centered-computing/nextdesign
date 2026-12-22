import type { DesignView } from '../module-design.types';

export default {
  "name": "NextShield",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "Sensitive data protection",
    "purpose": "Filters or masks sensitive data and stops transfers when protection is unavailable.",
    "functions": [
      "Classify and mask data",
      "Block protected outbound requests",
      "Restore masked values using authorized context"
    ],
    "boundary": "Filtering and restoration only. Not a personal data store or an AI provider.",
    "handoff": "Block outbound protected requests unless data is classified and protected. Masking does not authorize transmission.",
    "acceptance": "Block external transmission of protected content if filtering is unavailable. Separately verify the public-data path and the absence of persistent records."
  },
  "tr": {
    "role": "Hassas veriyi koruma",
    "purpose": "Hassas veriyi filtreler veya maskeler; koruma yoksa aktarımı durdurur.",
    "functions": [
      "Veri sınıfı ve maskeleme",
      "korunan çıkışı durdurma",
      "onaylı bağlamla geri eşleme."
    ],
    "boundary": "Filtre ve eşleme işlem sınırı; kişisel veri deposu veya AI sağlayıcısı değil.",
    "handoff": "Veri sınıfı ve koruma sağlanmıyorsa korunan istek çıkmaz; maskeleme aktarım yetkisi vermez.",
    "acceptance": "Korunan içerikte filtre yoksa dış gönderim durmalı; açık veri yolu ve kalıcı kayıt oluşturmama ayrı doğrulanmalı."
  },
  "layout": "steps",
  "example": {
    "title": "Protected data flow",
    "action": "Review data protection steps",
    "sample": [
      {
        "label": "Data class",
        "value": "Synthetic internal document"
      },
      {
        "label": "Preview",
        "value": "Institution name masked as [KURUM_01]"
      },
      {
        "label": "Outbound rule",
        "value": "No external transmission without permission"
      }
    ]
  },
  "exampleTr": {
    "title": "Korunan veri akışı",
    "action": "Koruma adımlarını incele",
    "sample": [
      {
        "label": "Veri sınıfı",
        "value": "Kurum içi kurgusal belge"
      },
      {
        "label": "Önizleme",
        "value": "Kurum etiketi [KURUM_01] ile maskeli"
      },
      {
        "label": "Çıkış kuralı",
        "value": "Aktarım izni olmadan dışa gönderim yok"
      }
    ]
  }
} as const satisfies DesignView;
