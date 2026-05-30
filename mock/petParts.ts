import type { InterestTag, PetParts } from '@/lib/types';

// 每个兴趣标签对宠物部件的贡献 —— 标签融合的"原料表"。
// 轨道 B 可在此基础上扩充更多部件风格 / 美术资产映射。
export const PART_CONTRIBUTION: Record<InterestTag, Partial<PetParts>> = {
  music: { ears: '耳机耳', aura: '音符光环' },
  pet: { ears: '圆耳', body: '绒毛团子' },
  food: { body: '圆滚身', eyes: '满足眯眼' },
  travel: { aura: '星尘光环', eyes: '好奇大眼' },
  game: { eyes: '像素眼', aura: '霓虹光' },
  study: { ears: '呆毛', eyes: '专注眼' },
  fitness: { body: '结实身', aura: '活力光' },
  art: { aura: '彩虹光晕', body: '柔彩身' },
  night: { eyes: '困困眼', aura: '月光晕' },
  healing: { ears: '软软耳', aura: '柔光环', body: '云朵身' },
};

// 默认部件（无标签时的兜底形象）
export const DEFAULT_PARTS: PetParts = {
  ears: '圆耳',
  eyes: '圆豆眼',
  body: '软团子身',
  aura: '微光',
};
