export type MenuItem = {
  id: string;
  name: string;
  price: number;
  unit?: string; // 「1本」「1個」などの単位（省略時は「個」）
  description: string;
  image: string;
  badge?: string;
  isAccent?: boolean;
  showOnTop?: boolean; // true にするとトップページの「人気メニュー」にも表示
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "yakitori",
    name: "焼き鳥",
    price: 140,
    unit: "本",
    description: "炭火焼き、手作り。香ばしく焼き上げた自慢の焼き鳥です！",
    image: "/images/yakitori.jpg",
    badge: "人気\nNo.1",
    isAccent: true,
    showOnTop: true,
  },
  {
    id: "teriyaki",
    name: "てりやきチキンプレート",
    price: 850,
    unit: "個",
    description: "ジューシーなチキンに特製てりやきソース。ごはんがすすむ定番プレート！",
    image: "/images/menu1.jpg",
    badge: "おすすめ",
    isAccent: false,
    showOnTop: true,
  },
  {
    id: "tacorice",
    name: "スパイシータコライス",
    price: 820,
    unit: "個",
    description: "ピリ辛の自家製ミートとたっぷり野菜。やみつきになるおいしさ！",
    image: "/images/menu2.jpg",
    badge: "人気",
    isAccent: false,
    showOnTop: true,
  },
  {
    id: "saladbowl",
    name: "彩り野菜のサラダボウル",
    price: 780,
    unit: "個",
    description: "たっぷり野菜と雑穀ごはんで大満足。ヘルシー志向の方におすすめ！",
    image: "/images/menu3.jpg",
    badge: "ヘルシー",
    isAccent: false,
    showOnTop: false,
  },
];
