import type { DesignView } from '../module-design.types';

export default {
  "name": "NextVision",
  "kind": "catalog",
  "family": "domain-applications",
  "en": {
    "role": "Image analysis and verification",
    "purpose": "Extracts reviewable findings from images and leaves uncertain findings for human verification.",
    "functions": [
      "Capture images and assess quality",
      "Extract uncertain findings",
      "Human verification"
    ],
    "boundary": "Image-processing product and experiment records. NextView handles display; NextResult handles human impact.",
    "handoff": "Label image findings with uncertainty and source information. Do not make automatic decisions about people.",
    "acceptance": "Distinguish measurements from model predictions using a synthetic image. Do not initiate action without permission and human verification."
  },
  "tr": {
    "role": "Görüntü analizi ve doğrulama",
    "purpose": "Görüntüden incelenebilir bulgular çıkarır ve belirsizliği insan doğrulamasına bırakır.",
    "functions": [
      "Görüntü alımı ve kalite",
      "belirsiz bulgu çıkarımı",
      "insan doğrulaması."
    ],
    "boundary": "Görsel işleme ürün ve deney kayıtları; NextView gösterim, NextResult insan etkisi.",
    "handoff": "Görüntüden gelen bulguyu belirsizlik ve kaynağıyla işaretle; kişi üzerinde otomatik karar verme.",
    "acceptance": "Kurgusal görüntüde ölçüm ile model tahmini ayrışsın; yetki ve insan doğrulaması olmadan sonuç işlem başlatmasın."
  },
  "layout": "compare",
  "example": {
    "title": "Verifiable findings from images",
    "action": "Review image finding",
    "sample": [
      {
        "label": "Image",
        "value": "Synthetic warehouse aisle frame"
      },
      {
        "label": "Quality",
        "value": "Low light · possible obstruction"
      },
      {
        "label": "Verification",
        "value": "Awaiting human verification"
      }
    ]
  },
  "exampleTr": {
    "title": "Görüntüden doğrulanabilir bulgu",
    "action": "Görüntü bulgusunu incele",
    "sample": [
      {
        "label": "Görüntü",
        "value": "Kurgusal depo koridoru karesi"
      },
      {
        "label": "Kalite",
        "value": "Düşük ışık · olası engel"
      },
      {
        "label": "Doğrulama",
        "value": "İnsan doğrulaması bekleniyor"
      }
    ]
  }
} as const satisfies DesignView;
