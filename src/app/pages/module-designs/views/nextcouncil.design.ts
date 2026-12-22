import type { DesignView } from '../module-design.types';

export default {
  "name": "NextCouncil",
  "kind": "catalog",
  "family": "ai-and-governance",
  "en": {
    "role": "Independent appeal review",
    "purpose": "Reviews appeals independently and keeps a record of the reasoned decision.",
    "functions": [
      "Authorized, independent appeals",
      "Recusals and conflicts of interest",
      "Reasoned decisions"
    ],
    "boundary": "Council review and authority. Technical signatures and approval mechanisms are separate.",
    "handoff": "Conflicts of interest and disputes over rights require a reasoned human decision. Keep applications and independent appeals separate.",
    "acceptance": "Record conflicts of interest and recusals. A council decision must not close the individual appeal path, or vice versa."
  },
  "tr": {
    "role": "Bağımsız itiraz incelemesi",
    "purpose": "İtirazları bağımsız değerlendirir ve gerekçeli kararın izini tutar.",
    "functions": [
      "Yetkili ve bağımsız itiraz",
      "çekilme/çıkar çatışması",
      "gerekçeli karar."
    ],
    "boundary": "Kurul değerlendirmesi ve yetkisi; teknik imza/approval primitive ayrı.",
    "handoff": "Çıkar çatışması veya hak uyuşmazlığında gerekçeli insan kararı; başvuru ve bağımsız itiraz kanalları ayrı.",
    "acceptance": "Çıkar çatışması ve çekilme kaydedilsin; kurul kararıyla bireysel itiraz yolu birbirini kapatmasın."
  },
  "layout": "queue",
  "example": {
    "title": "Independent appeal case",
    "action": "Open appeal case",
    "sample": [
      {
        "label": "Issue under appeal",
        "value": "Accessibility of workshop hours"
      },
      {
        "label": "Conflict of interest",
        "value": "The team that proposed the schedule does not take part in the review"
      },
      {
        "label": "Next step",
        "value": "Awaiting a reasoned human decision"
      }
    ]
  },
  "exampleTr": {
    "title": "Bağımsız itiraz dosyası",
    "action": "İtiraz dosyasını aç",
    "sample": [
      {
        "label": "İtiraz konusu",
        "value": "Atölye saatlerinin erişilebilirliği"
      },
      {
        "label": "Çıkar çatışması",
        "value": "Takvimi öneren ekip değerlendirmeye katılmaz"
      },
      {
        "label": "Sonraki adım",
        "value": "Gerekçeli insan kararı bekleniyor"
      }
    ]
  }
} as const satisfies DesignView;
