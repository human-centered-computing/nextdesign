import type { DesignView } from '../module-design.types';

export default {
  "name": "NextMessage",
  "kind": "catalog",
  "family": "human-entry-and-participation",
  "en": {
    "role": "Work-related messaging",
    "purpose": "Delivers work-related messages between authorized people and tracks delivery.",
    "functions": [
      "Messages and conversations",
      "Recipient permissions and delivery",
      "Correction and retention policy"
    ],
    "boundary": "Owns messages and conversations, not case tasks or decisions.",
    "handoff": "Two-way correspondence stays with the content owner. If it cannot be delivered, offer the person another channel.",
    "acceptance": "Deliver institutional messages only to authorized recipients. Prevent misdelivery and silent duplicates."
  },
  "tr": {
    "role": "İş bağlamında mesajlaşma",
    "purpose": "Yetkili kişiler arasında iş bağlamındaki mesajları taşır ve teslimi izler.",
    "functions": [
      "İleti ve konuşma",
      "alıcı yetkisi ve teslim",
      "düzeltme/saklama politikası."
    ],
    "boundary": "Konuşma ve mesaj; vaka görevi/kararı değildir.",
    "handoff": "İki yönlü yazışma içerik sahibinde kalır; teslim edilemezse insan için başka kanal öner.",
    "acceptance": "Kuruma ait mesaj yalnız yetkili alıcıya ulaştırılsın; yanlış alıcıya gönderim ve sessiz tekrar engellensin."
  },
  "layout": "timeline",
  "example": {
    "title": "Message within your work context",
    "action": "Open conversation",
    "sample": [
      {
        "label": "Subject",
        "value": "Workshop layout draft"
      },
      {
        "label": "Channel",
        "value": "Demo unit discussion"
      },
      {
        "label": "Sample delivery status",
        "value": "Delivered; no reply yet"
      }
    ]
  },
  "exampleTr": {
    "title": "İş bağlamında mesajlaşın",
    "action": "Konuşmayı aç",
    "sample": [
      {
        "label": "Konu",
        "value": "Atölye yerleşim taslağı"
      },
      {
        "label": "Kanal",
        "value": "Deneme birim görüşmesi"
      },
      {
        "label": "Teslim örneği",
        "value": "Teslim edildi; yanıt henüz yok"
      }
    ]
  }
} as const satisfies DesignView;
