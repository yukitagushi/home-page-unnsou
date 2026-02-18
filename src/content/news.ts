export type NewsCategory = "お知らせ" | "実績" | "採用" | "イベント";

export type NewsItem = {
  date: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  slug: string;
};

export const newsItems: NewsItem[] = [
  {
    date: "2026.02.15",
    category: "お知らせ",
    title: "ホームページをリニューアルしました",
    excerpt:
      "この度、弊社ホームページを全面リニューアルいたしました。今後とも岩泉運送をよろしくお願いいたします。",
    slug: "2026-02-15-renewal",
  },
  {
    date: "2026.01.20",
    category: "実績",
    title: "大型チャーター便の長距離輸送を完了しました",
    excerpt:
      "岩手県から関東方面への大型チャーター便による長距離輸送を無事完了いたしました。",
    slug: "2026-01-20-charter",
  },
  {
    date: "2026.01.10",
    category: "お知らせ",
    title: "冬季の配送について",
    excerpt:
      "冬季期間中は降雪・凍結の影響により、一部地域で配送に遅延が生じる場合がございます。",
    slug: "2026-01-10-winter",
  },
  {
    date: "2025.12.15",
    category: "採用",
    title: "大型トラックドライバーを募集しています",
    excerpt:
      "業務拡大に伴い、大型トラックドライバーを募集しております。経験者優遇、未経験者も歓迎です。",
    slug: "2025-12-15-driver",
  },
  {
    date: "2025.12.01",
    category: "イベント",
    title: "東北物流展示会に出展しました",
    excerpt:
      "東北地区の物流展示会に出展し、弊社の輸送サービスをご紹介いたしました。",
    slug: "2025-12-01-exhibition",
  },
  {
    date: "2025.11.20",
    category: "お知らせ",
    title: "年末年始休業のお知らせ",
    excerpt:
      "誠に勝手ながら、12月29日から1月3日まで年末年始休業とさせていただきます。",
    slug: "2025-11-20-newyear",
  },
];

export const newsCategories = [
  "すべて",
  "お知らせ",
  "実績",
  "採用",
  "イベント",
] as const;
