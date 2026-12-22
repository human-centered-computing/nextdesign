import type { DesignView } from '../module-design.types';

export default {
  "name": "NextView",
  "kind": "catalog",
  "family": "workspace",
  "en": {
    "role": "Data visualization",
    "purpose": "Visualizes authorized data from NextData without altering the raw data.",
    "functions": [
      "Case views and filters",
      "Return to source context",
      "Keep visibility separate from permission"
    ],
    "boundary": "Visualizes authorized data from NextData without changing the raw records; preserves the source and measurement details.",
    "handoff": "A display filter does not change who owns the record. Return to the source if a record appears to be missing.",
    "acceptance": "Changing the view must not alter the work record. Apply the saved preference for the same person and institution on a different device."
  },
  "tr": {
    "role": "Data görselleştirme",
    "purpose": "NextData’dan gelen yetkili veriyi görselleştirir; ham veriyi değiştirmez.",
    "functions": [
      "Vaka görünümü ve filtre",
      "bağlama dönüş",
      "görünüm ile izin ayrımı."
    ],
    "boundary": "NextData’dan gelen yetkili veriyi görselleştirir. Ham veriyi değiştirmez; kaynak ve ölçüm bilgisi korunur.",
    "handoff": "Gösterim filtresi içerik otoritesini değiştirmez; eksik görülen kayıt için kaynağa dön.",
    "acceptance": "Görünüm değişikliği iş kaydını değiştirmesin; farklı cihazda aynı kişi ve kurum için tanımlı tercih uygulansın."
  },
  "layout": "table",
  "example": {
    "title": "See the status at a glance",
    "action": "Open the view",
    "sample": [
      {
        "label": "Scenario",
        "value": "Campus library service"
      },
      {
        "label": "View",
        "value": "Wait-time trend"
      },
      {
        "label": "Period",
        "value": "Sample weekly view"
      }
    ]
  },
  "exampleTr": {
    "title": "Durumu tek bakışta görün",
    "action": "Görünümü aç",
    "sample": [
      {
        "label": "Senaryo",
        "value": "Kampüs kütüphane hizmeti"
      },
      {
        "label": "Görünüm",
        "value": "Bekleme eğilimi"
      },
      {
        "label": "Dönem",
        "value": "Örnek haftalık görünüm"
      }
    ]
  }
} as const satisfies DesignView;
