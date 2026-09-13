export const SITE = {
  name: "CreVision",
  tagline: "あなたの欲しいが、今そこに。",
  discordUrl: "https://discord.gg",
  inquiryEmail: "hello@crevision.jp",
} as const;

export const NAV_ITEMS = [
  { label: "概要", href: "/about" },
  { label: "流れ", href: "/journey" },
  { label: "メンバー", href: "/members" },
  { label: "ビジョン", href: "/vision" },
  { label: "コミュニティ", href: "/community" },
  { label: "お問い合わせ", href: "/contact" },
] as const;

export const JOURNEY = [
  { title: "アイデアを考える", body: "「作ってみたい」を、チームで話せるテーマにする。" },
  { title: "仲間を集める", body: "チームは会社という単位。役割を持ち寄って編成する。" },
  { title: "チームで開発する", body: "企画・デザイン・実装を行き来しながら、形にする。" },
  { title: "サービスをリリースする", body: "完成を待たず、誰かに使ってもらえる状態まで出す。" },
  { title: "ユーザーを集める", body: "届ける・伝えるところまで、一緒に手を動かす。" },
  { title: "収益化・事業化", body: "使われる先にある、事業としての挑戦まで見据える。" },
] as const;

export const MEMBERS = [
  "Web・アプリ・AIなどを開発したいエンジニア",
  "プログラミングを勉強中の人",
  "UI/UX・デザインが好きな人",
  "企画やプロダクト設計に興味がある人",
  "マーケティング・営業に挑戦したい人",
  "自分のアイデアをサービスにしたい人",
  "将来、起業や事業開発をしてみたい人",
] as const;
