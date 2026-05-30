import type { EmotionKey, EmotionMeta } from '@/lib/types';

// 情绪元数据：颜色（白底极简基调下的柔和情绪色）、文案、emoji
export const EMOTIONS: Record<EmotionKey, EmotionMeta> = {
  emo: {
    key: 'emo',
    label: '丧',
    color: '#6B7AA1',
    soft: '#EEF1F7',
    emoji: '🌧️',
    hook: '今天的你，是不是也有点丧？',
  },
  anxious: {
    key: 'anxious',
    label: '焦虑',
    color: '#E8A87C',
    soft: '#FBF0E8',
    emoji: '😰',
    hook: '深夜睡不着的你，在焦虑什么？',
  },
  lonely: {
    key: 'lonely',
    label: '孤独',
    color: '#7C9CBF',
    soft: '#EEF3F8',
    emoji: '🌙',
    hook: '一个人的时候，谁能懂你？',
  },
  tired: {
    key: 'tired',
    label: '内耗',
    color: '#A78BA6',
    soft: '#F4EFF4',
    emoji: '😮‍💨',
    hook: '精神内耗，又消耗了一整天吧？',
  },
  calm: {
    key: 'calm',
    label: '平静',
    color: '#8FB9A8',
    soft: '#EDF5F1',
    emoji: '🍃',
    hook: '难得平静的一刻，留住它。',
  },
  healing: {
    key: 'healing',
    label: '治愈',
    color: '#F2C14E',
    soft: '#FDF6E6',
    emoji: '☀️',
    hook: '今天也要被好好治愈呀。',
  },
};

export const EMOTION_LIST: EmotionMeta[] = Object.values(EMOTIONS);
