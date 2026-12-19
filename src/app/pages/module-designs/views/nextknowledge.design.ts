import type { DesignView } from '../module-design.types';

export default {
  "name": "NextKnowledge",
  "kind": "catalog",
  "family": "data-and-knowledge",
  "en": {
    "role": "Source-backed knowledge",
    "purpose": "Shows the basis for information and flags stale or conflicting material for review.",
    "functions": [
      "Link concepts to sources",
      "Record alternative interpretations",
      "Challenge outdated information"
    ],
    "boundary": "Curates and explains knowledge. Does not own documents or research evidence.",
    "handoff": "Show the source trace for a term or previous proposal. Reopen any contradiction during case analysis.",
    "acceptance": "Do not present expired information as current. Let users open the source revision and report errors."
  },
  "tr": {
    "role": "Kaynaklı bilgi yönetimi",
    "purpose": "Bilginin neye dayandığını gösterir ve eski ya da çelişen bilgiyi incelemeye açar.",
    "functions": [
      "Kavram ve kaynak ilişkilendirme",
      "alternatif yorum kaydı",
      "eskimiş bilgiye itiraz."
    ],
    "boundary": "Bilgi koleksiyonu ve açıklama; belge veya araştırma kanıtının sahibi değildir.",
    "handoff": "Terim veya önceki çözüm önerisi kaynak iziyle gelir; çelişkiyi vaka analizinde yeniden aç.",
    "acceptance": "Tarihi geçmiş bilgi güncel görünmesin; kullanıcı kaynağın sürümüne gidebilsin ve hatayı bildirebilsin."
  },
  "layout": "compare",
  "example": {
    "title": "See the sources behind the knowledge",
    "action": "Compare interpretations",
    "sample": [
      {
        "label": "Concept",
        "value": "Workshop accessibility"
      },
      {
        "label": "Source",
        "value": "Simulated campus guide · Section 3"
      },
      {
        "label": "Alternative interpretation",
        "value": "The scope could include a quiet participation area"
      }
    ]
  },
  "exampleTr": {
    "title": "Bilginin dayanağını görün",
    "action": "Yorumları karşılaştır",
    "sample": [
      {
        "label": "Kavram",
        "value": "Atölye erişilebilirliği"
      },
      {
        "label": "Kaynak",
        "value": "Kurgusal yerleşke rehberi · Bölüm 3"
      },
      {
        "label": "Alternatif yorum",
        "value": "Sessiz katılım alanı da kapsama alınabilir"
      }
    ]
  }
} as const satisfies DesignView;
