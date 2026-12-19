import type { DesignView } from '../module-design.types';

export default {
  "name": "NextDesign",
  "kind": "catalog",
  "family": "workspace",
  "en": {
    "role": "Customizable design",
    "purpose": "Personalizes the workspace language, appearance, and layout without changing permissions.",
    "functions": [
      "Appearance and language preferences",
      "Consistent access and status indicators",
      "Reversible layout choices"
    ],
    "boundary": "Defines appearance and component behavior; does not provide case files or assign roles.",
    "handoff": "Reject the design if Simple and Detailed views cannot preserve the same case, revision, and appeal. Users can return to the previous view.",
    "acceptance": "Keep the same case, revision, role, and appeal when changing Compact or Detailed view, language, or panel side. Restore keyboard focus."
  },
  "tr": {
    "role": "Kişiselleştirilebilir tasarım",
    "purpose": "Çalışma alanının dilini, görünümünü ve düzenini kişiselleştirir; yetkileri değiştirmez.",
    "functions": [
      "Görünüm ve dil tercihi",
      "sabit hak ve durum omurgası",
      "geri alınabilir düzen."
    ],
    "boundary": "Görünüm ve bileşen sözleşmesi; vaka dosyası veya rol vermez.",
    "handoff": "Sade ve Ayrıntılı aynı vaka, revizyon ve itirazı koruyamazsa tasarım kabul edilmez; kullanıcı önceki görünüme dönebilir.",
    "acceptance": "Sade/Ayrıntılı, dil ve kenar tercihi değişince vaka, revizyon, rol ve itiraz aynı kalsın; klavye odağı geri dönsün."
  },
  "layout": "compare",
  "example": {
    "title": "Customize your workspace",
    "action": "Compare previews",
    "sample": [
      {
        "label": "View",
        "value": "Detailed → Simple"
      },
      {
        "label": "Shared panel",
        "value": "Right"
      },
      {
        "label": "Preserved case revision",
        "value": "WS-03 · Revision 2"
      }
    ]
  },
  "exampleTr": {
    "title": "Çalışma alanınızı düzenleyin",
    "action": "Önizlemeyi karşılaştır",
    "sample": [
      {
        "label": "Görünüm",
        "value": "Ayrıntılı → sade"
      },
      {
        "label": "Ortak panel",
        "value": "Sağ"
      },
      {
        "label": "Korunan vaka sürümü",
        "value": "ATÖ-03 · Sürüm 2"
      }
    ]
  }
} as const satisfies DesignView;
