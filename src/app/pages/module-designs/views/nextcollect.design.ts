import type { DesignView } from '../module-design.types';

export default {
  "name": "NextCollect",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "Scheduled, authorized data collection",
    "purpose": "Imports new data from authorized API feeds into NextData at set intervals.",
    "functions": [
      "Connect to an authorized source API",
      "Collect streaming data at defined intervals",
      "Send new records to NextData with source and timestamp"
    ],
    "boundary": "NextCollect keeps the collection schedule and transfer trace. NextData owns the data catalog and quality management. This flow excludes unauthorized or personal data.",
    "handoff": "At each interval, send only new, authorized records to NextData. Stop if permission is revoked, and do not add duplicates.",
    "acceptance": "Import new records from an authorized API into NextData exactly once on the selected schedule. Stop importing if permission is revoked."
  },
  "tr": {
    "role": "İzinli ve periyodik veri toplama",
    "purpose": "İzinli API akışlarından yeni veriyi belirlenen aralıklarla NextData’ya aktarır.",
    "functions": [
      "İzinli kaynak API’sini bağlama",
      "Akan veriyi belirlenen aralıklarla toplama",
      "Yeni kayıtları kaynak ve zaman bilgisiyle NextData’ya aktarma."
    ],
    "boundary": "NextCollect toplama planını ve aktarım izini tutar. Veri kataloğu ve kalite yönetimi NextData’dadır; izinsiz veya kişisel veri bu akışa alınmaz.",
    "handoff": "Her periyotta yalnızca yeni ve izinli kayıtları NextData’ya aktar. Yetki kalkarsa durdur; aynı kayıt yeniden gelirse ikinci kez ekleme.",
    "acceptance": "İzinli API’den gelen yeni kayıt seçilen periyotta NextData’ya bir kez aktarılsın; izin kalkarsa yeni aktarım olmasın."
  },
  "layout": "steps",
  "example": {
    "title": "API stream and scheduled transfer",
    "action": "Preview transfer schedule",
    "sample": [
      {
        "label": "Source API",
        "value": "NextWater · tank level measurement stream"
      },
      {
        "label": "Transfer interval",
        "value": "Every 15 minutes"
      },
      {
        "label": "Destination",
        "value": "NextData · water measurements"
      }
    ]
  },
  "exampleTr": {
    "title": "API akışı ve periyodik aktarım",
    "action": "Aktarım planını önizle",
    "sample": [
      {
        "label": "Kaynak API",
        "value": "NextWater · depo seviyesi ölçüm akışı"
      },
      {
        "label": "Aktarım periyodu",
        "value": "15 dakikada bir"
      },
      {
        "label": "Hedef",
        "value": "NextData · su ölçümleri"
      }
    ]
  }
} as const satisfies DesignView;
