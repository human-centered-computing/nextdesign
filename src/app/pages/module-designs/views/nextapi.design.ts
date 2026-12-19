import type { DesignView } from '../module-design.types';

export default {
  "name": "NextAPI",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "API contracts and examples",
    "purpose": "Shows API contracts and sample outputs and routes problems to the service owner.",
    "functions": [
      "API contracts",
      "Show synthetic examples and errors",
      "Return issues to the service owner"
    ],
    "boundary": "API documentation and test catalog. Domain data remains with the domain module.",
    "handoff": "Return failing contract tests to the provider. Validating with sample data does not create a real work record or grant permission to open one.",
    "acceptance": "Verify that the contract, permissions, and error responses match. The sample test must not offer live writes."
  },
  "tr": {
    "role": "API sözleşmeleri ve örnekleri",
    "purpose": "API sözleşmelerini ve örnek sonuçları gösterir; sorunları ilgili servis sahibine yönlendirir.",
    "functions": [
      "API sözleşmesi",
      "sentetik örnek ve hata gösterimi",
      "servis sahibine iade."
    ],
    "boundary": "API dokümantasyonu ve test kataloğu; alan verisi alan modülünde.",
    "handoff": "Sözleşme testi yanlışsa sağlayıcıya dön; örnek veriyle doğrulama gerçek iş kaydı veya açma yetkisi değil.",
    "acceptance": "Sözleşme, yetki ve hata çıktıları eşleşsin; örnek denemede canlıya yazma seçeneği olmasın."
  },
  "layout": "record",
  "example": {
    "title": "API contracts and examples",
    "action": "Review contract",
    "sample": [
      {
        "label": "Draft contract",
        "value": "GET /v1/example/units"
      },
      {
        "label": "Synthetic response",
        "value": "200 · Workshop A"
      },
      {
        "label": "Documented error",
        "value": "503 · Service unavailable"
      }
    ]
  },
  "exampleTr": {
    "title": "API sözleşmesi ve örnekleri",
    "action": "Sözleşmeyi incele",
    "sample": [
      {
        "label": "Sözleşme taslağı",
        "value": "GET /v1/example/units"
      },
      {
        "label": "Sentetik yanıt",
        "value": "200 · Atölye A"
      },
      {
        "label": "Belgelenmiş hata",
        "value": "503 · Servis kullanılamıyor"
      }
    ]
  }
} as const satisfies DesignView;
