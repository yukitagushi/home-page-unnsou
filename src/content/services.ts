export type ServiceItem = {
  number: string;
  title: string;
  subtitle: string;
  bullets: string[];
  image: string;
};

export const services: ServiceItem[] = [
  {
    number: "01",
    title: "一般貨物運送",
    subtitle: "岩手県を拠点に全国各地へ確実にお届け",
    bullets: [
      "小口から大口まで幅広い貨物に対応",
      "定期便・スポット便の柔軟な運行体制",
      "GPS管理による貨物のリアルタイム追跡",
    ],
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  },
  {
    number: "02",
    title: "チャーター便",
    subtitle: "お客様専用の車両で安全・迅速に輸送",
    bullets: [
      "お客様のスケジュールに合わせた運行",
      "混載なしの安心輸送",
      "大型・特殊車両にも対応可能",
    ],
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80",
  },
  {
    number: "03",
    title: "定期便",
    subtitle: "定められたルートとスケジュールで安定輸送",
    bullets: [
      "毎日・毎週の定期配送ルートを設定",
      "安定したコストと納期管理",
      "長期契約による特別料金のご提案",
    ],
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  },
  {
    number: "04",
    title: "倉庫保管",
    subtitle: "一時保管から長期保管まで柔軟に対応",
    bullets: [
      "入出庫管理の徹底",
      "在庫管理システムによる正確な管理",
      "配送との連携でワンストップ対応",
    ],
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  },
  {
    number: "05",
    title: "配送代行",
    subtitle: "お客様の物流業務を丸ごとサポート",
    bullets: [
      "受注から配送まで一括管理",
      "EC事業者向けの物流代行サービス",
      "柔軟な配送エリアに対応",
    ],
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
  },
];

export const flowSteps: string[] = [
  "お問い合わせ",
  "ヒアリング・打ち合わせ",
  "お見積り提出",
  "ご契約・発注",
  "配車手配",
  "集荷・積込み",
  "輸送・配送",
  "納品完了",
];
