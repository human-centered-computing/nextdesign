import type { DesignView } from '../module-design.types';

export default {
  "name": "NextNotify",
  "kind": "catalog",
  "family": "human-entry-and-participation",
  "en": {
    "role": "Notifications and delivery tracking",
    "purpose": "Sends updates through the chosen channel and shows delivery status.",
    "functions": [
      "Choose channels and preferences",
      "Sent and delivered statuses",
      "Fallback for missed notifications"
    ],
    "boundary": "Owns the notification queue and delivery channel, not the decision or work content.",
    "handoff": "Delivered, read, and acted on are distinct. A notification failure does not silently end the process.",
    "acceptance": "Produce a single alert for repeated events. Do not reveal alert details after permission is lost."
  },
  "tr": {
    "role": "Bildirim ve teslim takibi",
    "purpose": "Güncellemeleri seçilen kanala bildirir ve teslim durumunu gösterir.",
    "functions": [
      "Kanal ve tercih seçimi",
      "gönderi ve teslim durumları",
      "kaçırılana alternatif."
    ],
    "boundary": "Bildirim kuyruğu ve teslim kanalı; karar veya iş içeriği değil.",
    "handoff": "İletildi, okundu ve işlem yapıldı ayrı; bildirim hatası süreci gizlice sonlandırmaz.",
    "acceptance": "Yinelenen olay tek uyarı üretsin; yetki kaybında bildirim ayrıntısı açılmasın."
  },
  "layout": "queue",
  "example": {
    "title": "Notification and action status",
    "action": "View notification details",
    "sample": [
      {
        "label": "Notification",
        "value": "Simulated draft review"
      },
      {
        "label": "Channel",
        "value": "In-app"
      },
      {
        "label": "Status",
        "value": "Sent; unread; no action taken"
      }
    ]
  },
  "exampleTr": {
    "title": "Bildirim ve işlem durumu",
    "action": "Bildirim ayrıntısını aç",
    "sample": [
      {
        "label": "Bildirim",
        "value": "Kurgusal taslak incelemesi"
      },
      {
        "label": "Kanal",
        "value": "Uygulama içi"
      },
      {
        "label": "Durum",
        "value": "Gönderildi; okunmadı, işlem yapılmadı"
      }
    ]
  }
} as const satisfies DesignView;
