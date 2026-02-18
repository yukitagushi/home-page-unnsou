export type ProductItem = {
  number: string;
  title: string;
  description: string;
  specs: string[];
  image: string;
};

export const products: ProductItem[] = [
  {
    number: "01",
    title: "小口配送",
    description:
      "パレット単位や少量の荷物を、効率的なルートで確実にお届けします。小ロットでもお気軽にご相談ください。",
    specs: ["パレット単位から対応", "東北エリア翌日配送", "混載便で低コスト"],
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  },
  {
    number: "02",
    title: "大口輸送",
    description:
      "大量の貨物を一括で輸送します。大型トラックを多数保有し、まとまった荷物にも迅速に対応。",
    specs: [
      "10トン車・大型車対応",
      "全国主要都市への輸送",
      "定期大口契約で割引適用",
    ],
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80",
  },
  {
    number: "03",
    title: "長距離輸送",
    description:
      "岩手県から全国各地への長距離輸送を行います。経験豊富なドライバーが安全に運行。",
    specs: ["全国対応", "中継輸送で効率化", "運行管理システムで安全管理"],
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
  },
  {
    number: "04",
    title: "建材・資材輸送",
    description:
      "建築資材や工業用資材など、重量物や長尺物の輸送にも対応します。積み下ろしのサポートもお任せください。",
    specs: [
      "平ボデー車による長尺物対応",
      "クレーン付き車両も手配可能",
      "現場への直接配送",
    ],
    image:
      "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=800&q=80",
  },
  {
    number: "05",
    title: "食品・農産物輸送",
    description:
      "岩泉町の豊かな自然が育んだ農産物や食品を、鮮度を保ちながら全国へお届けします。",
    specs: [
      "温度管理に配慮した輸送",
      "岩手県産品の全国出荷",
      "繁忙期の増車対応",
    ],
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
  },
  {
    number: "06",
    title: "緊急配送",
    description:
      "急な配送ニーズにも迅速に対応します。お電話一本で最短での手配を行います。",
    specs: ["当日集荷・翌日配送", "休日・夜間の対応可能", "専用車両の即時手配"],
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  },
];
