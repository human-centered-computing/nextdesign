import type { DesignView } from '../module-design.types';

export default {
  "name": "NextResult",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Human impact measurement",
    "purpose": "Evaluates the effect of a solution on people separately from delivery.",
    "functions": [
      "Baseline and target",
      "Human outcomes and measures that could disprove a claim",
      "Return failures to the case"
    ],
    "boundary": "Keeps the scope and record of human-benefit evaluation. It does not close tasks.",
    "handoff": "Define the baseline and access criteria first. If the solution does not work, reopen a new case revision and retain the negative finding.",
    "acceptance": "Record queue reduction and access verification separately. Return negative or uncertain results for review."
  },
  "tr": {
    "role": "İnsan üzerindeki etkiyi ölçme",
    "purpose": "Teslimden ayrı olarak, çözümün insanlar üzerindeki etkisini değerlendirir.",
    "functions": [
      "Başlangıç ve hedef",
      "insanın sonucu ve disconfirming ölçüm",
      "başarısızlığı vakaya geri verme."
    ],
    "boundary": "İnsan faydası değerlendirme kaydı ve kapsamı; görev kapanışı değil.",
    "handoff": "Önce başlangıç ve erişim ölçütü; işe yaramadığında vaka yeni revizyonla açılır ve olumsuz bulgu kaybolmaz.",
    "acceptance": "Kuyruk azalması ile erişim doğrulaması ayrı kaydedilsin; olumsuz veya belirsiz sonuç geri incelemeye gidebilsin."
  },
  "layout": "compare",
  "example": {
    "title": "Evaluate the impact, not just the delivery",
    "action": "Open the impact card",
    "sample": [
      {
        "label": "Deliverable",
        "value": "Announcement prototype"
      },
      {
        "label": "Human impact measure",
        "value": "Time to find the information"
      },
      {
        "label": "Measurement status",
        "value": "No pilot measurement yet"
      }
    ]
  },
  "exampleTr": {
    "title": "Teslimatı değil, etkisini değerlendirin",
    "action": "Etki kartını aç",
    "sample": [
      {
        "label": "Teslimat",
        "value": "Duyuru prototipi"
      },
      {
        "label": "İnsan etkisi ölçütü",
        "value": "Bilgiyi bulma süresi"
      },
      {
        "label": "Ölçüm durumu",
        "value": "Pilot ölçümü yapılmadı"
      }
    ]
  }
} as const satisfies DesignView;
