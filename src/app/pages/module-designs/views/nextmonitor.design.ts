import type { DesignView } from '../module-design.types';

export default {
  "name": "NextMonitor",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Service health and monitoring",
    "purpose": "Monitors service health, dependencies, and recovery after outages.",
    "functions": [
      "Monitor health and dependencies",
      "Alert on outages",
      "Verify recovery"
    ],
    "boundary": "Provides operational signals. NextSetup owns installation and the module lifecycle.",
    "handoff": "Offer another channel if the service is unavailable. Restored service health does not automatically close a person's case.",
    "acceptance": "Distinguish an unavailable service from a working catalog card. Do not close open cases automatically when service resumes."
  },
  "tr": {
    "role": "Servis sağlığı ve izleme",
    "purpose": "Servislerin sağlığını, bağımlılıklarını ve kesinti sonrası toparlanmasını izler.",
    "functions": [
      "Sağlık ve bağımlılık ölçümü",
      "kesinti uyarısı",
      "toparlanma doğrulaması."
    ],
    "boundary": "Operasyon sinyali; kurulum ve modül yaşam döngüsü sahibi NextSetup.",
    "handoff": "Erişilemiyorsa alternatif kanal sun; sağlık normale dönse de insanın vakası otomatik kapanmaz.",
    "acceptance": "Kesilen servis, çalışan katalog kartından ayrışsın; servis dönse de açık vakalar otomatik kapanmasın."
  },
  "layout": "table",
  "example": {
    "title": "Service health",
    "action": "View health details",
    "sample": [
      {
        "label": "Service",
        "value": "Demo document gateway"
      },
      {
        "label": "Last check",
        "value": "Simulated check 12"
      },
      {
        "label": "Simulation result",
        "value": "Latency warning · 420 ms"
      }
    ]
  },
  "exampleTr": {
    "title": "Servislerin sağlık görünümü",
    "action": "Sağlık ayrıntısını aç",
    "sample": [
      {
        "label": "Servis",
        "value": "Deneme belge ağ geçidi"
      },
      {
        "label": "Son kontrol",
        "value": "Kurgusal kontrol 12"
      },
      {
        "label": "Simülasyon sonucu",
        "value": "Gecikme uyarısı · 420 ms"
      }
    ]
  }
} as const satisfies DesignView;
