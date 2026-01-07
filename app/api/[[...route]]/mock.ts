// 恋愛マッチングアプリのモックデータ

type UserId = "id1" | "id2" | "id3" | "id4" | "id5" | "id6";

export type Profile = {
  id: UserId;
  name: string;
  age: number;
  gender: "male" | "female";
  location: string;
  bio: string;
  interests: string[];
  imageUrl: string;
};

export type UserWithMatches = {
  profile: Profile;
  matches: Profile[];
};

// メインユーザー
const mainProfile: Profile = {
  id: "id1",
  name: "佐藤 美咲",
  age: 26,
  gender: "female",
  location: "東京都渋谷区",
  bio: "カフェ巡りが好きです。週末は新しいことに挑戦しています 😊",
  interests: ["カフェ巡り", "読書", "映画鑑賞", "旅行"],
  imageUrl: "https://randomuser.me/api/portraits/women/1.jpg",
};

// マッチング候補
const matchedProfiles: Profile[] = [
  { id: "id2", name: "田中 健太", age: 28, gender: "male", location: "東京都港区", bio: "プログラミングと登山を楽しんでいます。一緒に楽しめる人を探しています ✨", interests: ["プログラミング", "登山", "カメラ", "カフェ巡り"], imageUrl: "https://randomuser.me/api/portraits/men/2.jpg" },
  { id: "id3", name: "山田 大輔", age: 30, gender: "male", location: "東京都世田谷区", bio: "グルメが好きです。週末は新しいことに挑戦しています 💫", interests: ["グルメ", "旅行", "ワイン", "映画鑑賞"], imageUrl: "https://randomuser.me/api/portraits/men/4.jpg" },
  { id: "id4", name: "佐々木 蓮", age: 27, gender: "male", location: "東京都中央区", bio: "アニメと音楽を楽しんでいます。一緒に楽しめる人を探しています 🎵", interests: ["アニメ", "ゲーム", "音楽", "カフェ巡り"], imageUrl: "https://randomuser.me/api/portraits/men/10.jpg" },
  { id: "id5", name: "松本 陸", age: 29, gender: "male", location: "東京都新宿区", bio: "趣味はゲームです。プログラミングにも興味があります 💫", interests: ["ゲーム", "プログラミング", "アニメ", "カフェ巡り"], imageUrl: "https://randomuser.me/api/portraits/men/14.jpg" },
  { id: "id6", name: "中島 遼", age: 28, gender: "male", location: "東京都渋谷区", bio: "ワインとデザインを楽しんでいます。一緒に楽しめる人を探しています 🎵", interests: ["ワイン", "グルメ", "デザイン", "旅行"], imageUrl: "https://randomuser.me/api/portraits/men/20.jpg" },
];

export const userWithMatches: UserWithMatches = {
  profile: mainProfile,
  matches: matchedProfiles,
};