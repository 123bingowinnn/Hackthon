// ============================================================
// 全局类型契约 —— 并行开发的"宪法"，改字段必须先在 CONTRACTS.md 同步
// ============================================================

// ---------- 情绪 ----------
export type EmotionKey =
  | 'emo' // 丧 / 低落
  | 'anxious' // 焦虑
  | 'lonely' // 孤独
  | 'tired' // 精神内耗
  | 'calm' // 平静
  | 'healing'; // 治愈

export interface EmotionMeta {
  key: EmotionKey;
  label: string; // 中文标签
  color: string; // 主色 hex
  soft: string; // 浅色背景 hex
  emoji: string; // 占位 emoji
  hook: string; // 信息流卡片钩子文案
}

// ---------- 兴趣标签（用于打标 + 标签融合生宠） ----------
export type InterestTag =
  | 'music'
  | 'pet'
  | 'food'
  | 'travel'
  | 'game'
  | 'study'
  | 'fitness'
  | 'art'
  | 'night'
  | 'healing';

// ---------- 视频卡片（信息流 + 树洞来源） ----------
export interface VideoCard {
  id: string;
  cover: string; // 封面：mock 用情绪色 hex 渲染色块
  title: string;
  author: string;
  emotion: EmotionKey;
  tags: InterestTag[];
  deeplink: string; // 抖音视频链接（mock 短链）
}

// ---------- 蛋 ----------
export interface EggState {
  cracks: number; // 0-3 裂纹数
  hatched: boolean;
}

// ---------- 宠物 ----------
export interface PetParts {
  ears: string;
  eyes: string;
  body: string;
  aura: string; // 光效
}

export type PetMood =
  | 'idle'
  | 'happy'
  | 'sad'
  | 'thinking'
  | 'excited'
  | 'comfort';

export interface PetState {
  name: string;
  parts: PetParts;
  mood: PetMood;
  fromTags: InterestTag[]; // 由哪些标签融合而来
}

// ---------- 心事（树洞） ----------
export interface Secret {
  id: string;
  text: string;
  emotion: EmotionKey;
  createdAt: number;
}

// ---------- 树洞热评（mock：同情绪抖音热评） ----------
export interface HollowComment {
  id: string;
  emotion: EmotionKey;
  text: string; // 热评内容
  author: string; // @账号
  videoCover: string; // 来源视频缩略图（mock 色块）
  videoTitle: string;
  deeplink: string; // 跳原视频
  likes: number;
}

// ---------- AI 聊天返回契约（前后端共用，不许改结构） ----------
export interface ChatResponse {
  reply: string; // 一句共情
  mood: PetMood; // 宠物表情
  options: string[]; // 2-3 个选择题选项
}

// ---------- 全局 store schema ----------
export interface AppState {
  // state
  emotion: EmotionKey | null;
  interestTags: InterestTag[];
  egg: EggState;
  pet: PetState | null;
  secrets: Secret[];

  // actions（全部 immutable 更新）
  setEmotion: (e: EmotionKey) => void;
  setInterestTags: (t: InterestTag[]) => void;
  addCrack: () => void;
  hatch: (pet: PetState) => void;
  setPetMood: (m: PetMood) => void;
  addSecret: (s: Secret) => void;
  reset: () => void;
}
