import type { DesignView } from '../module-design.types';

export default {
  "name": "NextAgora",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "Evidence-based discussion",
    "purpose": "Brings together views, reasons, and objections; discussion alone is not a decision.",
    "functions": [
      "Evidence-linked discussion",
      "Alternatives and reservations",
      "Non-binding handoff to authorized analysis"
    ],
    "boundary": "Keeps a record of the discussion and its rounds. It is not a final operating decision or field evidence.",
    "handoff": "Discuss disagreement using a summary safe to share publicly. Send the proposal back to analysis; it does not grant permission.",
    "acceptance": "Attribute human and AI contributions accurately. Do not silently change past records when a round is locked."
  },
  "tr": {
    "role": "Kanıta dayalı tartışma",
    "purpose": "Görüşleri, gerekçeleri ve itirazları bir araya getirir; tartışma tek başına karar değildir.",
    "functions": [
      "Kaynaklı tartışma",
      "alternatif ve çekince",
      "yetkili analize bağlayıcı olmayan devir."
    ],
    "boundary": "Tartışma/tur kaydı; nihai operasyon kararı veya saha kanıtı değil.",
    "handoff": "Görüş ayrılığı kamuya güvenli özetle tartışılır; çıktı bağlayıcı izin değil, analize dönen öneridir.",
    "acceptance": "İnsan ve yapay zekâ katkıları doğru atfedilsin; tur kilitliyken geçmiş kayıt sessizce değiştirilmesin."
  },
  "layout": "compare",
  "example": {
    "title": "Discuss views with their supporting evidence",
    "action": "Open the sample discussion",
    "sample": [
      {
        "label": "Discussion",
        "value": "One announcement or multiple channels?"
      },
      {
        "label": "Opposing view",
        "value": "Keep printed access"
      },
      {
        "label": "Basis",
        "value": "Synthetic process map"
      }
    ]
  },
  "exampleTr": {
    "title": "Görüşleri dayanaklarıyla tartışın",
    "action": "Tartışma örneğini aç",
    "sample": [
      {
        "label": "Tartışma",
        "value": "Tek duyuru mu, çok kanallı duyuru mu?"
      },
      {
        "label": "Karşı görüş",
        "value": "Basılı erişim korunmalı"
      },
      {
        "label": "Dayanak",
        "value": "Kurgusal süreç haritası"
      }
    ]
  }
} as const satisfies DesignView;
