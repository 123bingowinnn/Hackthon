import type { InterestTag } from '@/lib/types';

// 兴趣标签的展示信息（UI 用）
export const TAG_LABEL: Record<InterestTag, string> = {
  music: '音乐',
  pet: '萌宠',
  food: '美食',
  travel: '旅行',
  game: '游戏',
  study: '学习',
  fitness: '健身',
  art: '艺术',
  night: '夜猫子',
  healing: '治愈',
};

export const TAG_EMOJI: Record<InterestTag, string> = {
  music: '🎧',
  pet: '🐾',
  food: '🍜',
  travel: '🧳',
  game: '🎮',
  study: '📚',
  fitness: '🏃',
  art: '🎨',
  night: '🌙',
  healing: '🌿',
};

export const TAG_LIST: InterestTag[] = Object.keys(TAG_LABEL) as InterestTag[];
