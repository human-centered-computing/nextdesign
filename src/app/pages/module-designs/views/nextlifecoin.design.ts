import type { DesignView } from '../module-design.types';

export default {
  "name": "NextLifeCoin",
  "kind": "catalog",
  "family": "evidence-impact-and-publication",
  "en": {
    "role": "Personal wallet and recognition earned from verified contributions",
    "purpose": "Connect one NextID account to one wallet, see its balance, and confirm transfers from NextLife. The local lab uses simulated units only.",
    "functions": [
      "Activate or connect a wallet after NextID verification",
      "See balance, approved allocations, and receipts",
      "Review recipient and amount, verify the operation, and sign the transfer"
    ],
    "boundary": "NextContribution records effort; NextLedger holds finalized evidence. The prototype does not activate real wallets, mint live coins, or store private keys.",
    "handoff": "Approved allocations rely on finalized evidence. Wallet transfers move existing balances and do not transfer the original contribution credit.",
    "acceptance": "Repeat sign-in must not create a second wallet. Require fresh operation verification and wallet approval; deny replay and never request recovery words."
  },
  "tr": {
    "role": "Kişisel cüzdan ve doğrulanmış katkıya dayalı tahsis",
    "purpose": "Her NextID için bir cüzdan hesabı aç; bakiyeyi NextLife’ta gör ve aktarımları oradan onayla. Yerel eğitimde yalnızca deneme birimleri kullanılır.",
    "functions": [
      "NextID ile doğrula ve cüzdanı etkinleştir",
      "Bakiyeyi, onaylı tahsisleri ve işlem makbuzlarını görüntüle",
      "Alıcıyı ve miktarı incele, işlemi doğrula ve cüzdanla imzala"
    ],
    "boundary": "Emek kaydı NextContribution’da, kesinleşmiş kanıt NextLedger’da. Prototip gerçek cüzdan açmaz, coin çıkarmaz ve kullanıcı anahtarı saklamaz.",
    "handoff": "Tahsis yalnız kesinleşmiş emek kanıtına dayanır. Transfer mevcut bakiyeyi taşır, emeğin sahibini değiştirmez.",
    "acceptance": "Tekrar giriş ikinci cüzdan açmasın. İşlem anında doğrulama ve cüzdan imzası istensin; aynı onay tekrar kullanılamasın ve kurtarma kelimeleri istenmesin."
  },
  "layout": "record",
  "example": {
    "title": "Personal wallet · test network",
    "action": "Review a test transfer",
    "sample": [
      {
        "label": "Wallet A",
        "value": "75 test units"
      },
      {
        "label": "Wallet B",
        "value": "25 test units"
      },
      {
        "label": "Last transaction",
        "value": "25 units transferred after review; total supply remains 100"
      }
    ]
  },
  "exampleTr": {
    "title": "Kişisel cüzdan · deneme ağı",
    "action": "Deneme transferini incele",
    "sample": [
      {
        "label": "Cüzdan A",
        "value": "75 deneme birimi"
      },
      {
        "label": "Cüzdan B",
        "value": "25 deneme birimi"
      },
      {
        "label": "Son işlem",
        "value": "25 birim onayla gönderildi; toplam arz 100"
      }
    ]
  }
} as const satisfies DesignView;
