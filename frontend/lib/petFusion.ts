import type { EmotionKey, InterestTag, PetParts, PetState } from './types';
import { DEFAULT_PARTS, PART_CONTRIBUTION } from '@/mock/petParts';

// 标签融合 baseline：多个兴趣标签叠加出一只宠物的部件。
// immutable —— 每次 reduce 返回新对象，不改 DEFAULT_PARTS。
export function fuseParts(tags: InterestTag[]): PetParts {
  return tags.reduce<PetParts>(
    (acc, tag) => ({ ...acc, ...PART_CONTRIBUTION[tag] }),
    { ...DEFAULT_PARTS },
  );
}

// 根据情绪 + 标签起个名字（baseline，轨道 B/C 可换更有梗的命名）
const EMOTION_NICK: Record<EmotionKey, string> = {
  emo: '小丧',
  anxious: '团团',
  lonely: '陪陪',
  tired: '歇歇',
  calm: '安安',
  healing: '暖暖',
};

export function petNameFrom(emotion: EmotionKey): string {
  return EMOTION_NICK[emotion] ?? '蛋仔';
}

// 一步生成完整宠物（孵化时调用）
export function hatchPet(
  emotion: EmotionKey,
  tags: InterestTag[],
): PetState {
  return {
    name: petNameFrom(emotion),
    parts: fuseParts(tags),
    mood: 'idle',
    fromTags: tags,
  };
}
