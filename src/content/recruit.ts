export type Position = {
  type: string;
  title: string;
  description: string;
  qualifications: string[];
};

export const positions: Position[] = [
  {
    type: "正社員",
    title: "大型トラックドライバー",
    description:
      "大型トラックによる一般貨物の長距離・中距離輸送を担当していただきます。安全運転を心がけ、お客様の大切な荷物を確実にお届けする仕事です。",
    qualifications: [
      "大型自動車免許（必須）",
      "運送業での実務経験がある方歓迎",
      "長距離運転に抵抗のない方",
    ],
  },
  {
    type: "正社員",
    title: "倉庫作業員",
    description:
      "倉庫内での荷物の入出庫作業、検品、在庫管理を担当していただきます。フォークリフト操作が可能な方は優遇いたします。",
    qualifications: [
      "フォークリフト免許（あれば尚可）",
      "体力に自信のある方",
      "未経験者歓迎",
    ],
  },
  {
    type: "正社員",
    title: "配車担当",
    description:
      "日々の配車計画の立案、ドライバーへの指示、お客様との調整業務を担当していただきます。物流全体を見渡す司令塔としての役割です。",
    qualifications: [
      "運送業または物流業での経験がある方歓迎",
      "コミュニケーション能力の高い方",
      "PC操作（Excel等）ができる方",
    ],
  },
];

export const benefits = [
  {
    title: "充実の福利厚生",
    description:
      "各種社会保険完備、退職金制度、制服貸与など、安心して長く働ける環境を整えています。",
  },
  {
    title: "働きやすい環境",
    description:
      "有給休暇の取得推奨、残業時間の管理徹底など、ワークライフバランスを大切にしています。",
  },
  {
    title: "スキルアップ支援",
    description:
      "大型免許取得支援制度、安全運転講習など、スキルアップを全面的にバックアップします。",
  },
  {
    title: "安定した経営基盤",
    description:
      "地域密着型の安定した受注基盤を持ち、長期的に安心して働いていただけます。",
  },
];

export const requirements = {
  location: "岩手県下閉伊郡岩泉町",
  hours: "8:00〜17:00（休憩60分）",
  holidays: "日曜・祝日、夏季休暇、年末年始休暇",
  salary: "経験・能力を考慮の上、当社規定により優遇",
  welfare: "各種社会保険完備、退職金制度、資格取得支援制度、制服貸与",
};
