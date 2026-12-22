import type { DesignView } from '../module-design.types';

export default {
  "name": "NextDeveloper",
  "kind": "catalog",
  "family": "transformation-and-delivery",
  "en": {
    "role": "From need to solution design",
    "purpose": "Compares ways to address a need with and without software.",
    "functions": [
      "Separate the problem from assumptions",
      "Try non-software, evidence-gathering, and software options",
      "Hand off options with reasons"
    ],
    "boundary": "Explores solutions, runs trials, and prepares delivery. NextRoadmap owns the canonical analysis, NextProject manages delivery, and NextCode owns code.",
    "handoff": "Test alternatives against evidence. Send recurring structural needs to NextRoadmap for analysis without delaying urgent help with a deadline.",
    "acceptance": "Show an alternative without software for the same need. Do not reuse an old approval when new evidence appears."
  },
  "tr": {
    "role": "İhtiyaçtan çözüm tasarımına",
    "purpose": "Bir ihtiyacın yazılımlı ve yazılımsız çözüm yollarını karşılaştırır.",
    "functions": [
      "Sorunu ve varsayımları ayırma",
      "yazılımsız/kanıt/yazılım denemeleri",
      "gerekçeli seçenek devri."
    ],
    "boundary": "Çözüm keşfi, deneme ve teslim hazırlığı; kanonik analiz NextRoadmap, yürütme NextProject, kod NextCode.",
    "handoff": "Alternatifleri kanıtla dener; tekrarlı sistemik ihtiyaç için kanonik analiz önerisini NextRoadmap’e iletir, süreli acil yardımı bekletmez.",
    "acceptance": "Aynı ihtiyaç için yazılımsız alternatif de gösterilsin; yeni kanıt geldiğinde eski onay kullanılmasın."
  },
  "layout": "compare",
  "example": {
    "title": "Compare ways to solve the problem",
    "action": "Open the solution options",
    "sample": [
      {
        "label": "Need",
        "value": "Easy access to study-space hours"
      },
      {
        "label": "Process option",
        "value": "Consolidate the existing announcements"
      },
      {
        "label": "Software option",
        "value": "Add a shared schedule view"
      }
    ]
  },
  "exampleTr": {
    "title": "Çözüm yolunu karşılaştırın",
    "action": "Çözüm seçeneklerini aç",
    "sample": [
      {
        "label": "İhtiyaç",
        "value": "Etüt saatlerine kolay erişim"
      },
      {
        "label": "Süreç seçeneği",
        "value": "Mevcut duyuru akışını birleştir"
      },
      {
        "label": "Yazılım seçeneği",
        "value": "Ortak saat görünümü ekle"
      }
    ]
  }
} as const satisfies DesignView;
