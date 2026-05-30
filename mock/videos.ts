import type { VideoCard } from '@/lib/types';
import { EMOTIONS } from './emotions';

// 模拟"刷到的视频"库：每条带情绪打标 + 兴趣标签。
// cover 用情绪色 hex，前端渲染成色块（避免外链图加载失败）。
export const VIDEOS: VideoCard[] = [
  {
    id: 'v1',
    cover: EMOTIONS.emo.color,
    title: '一个人加班到凌晨，城市的灯都灭了',
    author: '@深夜打工人',
    emotion: 'emo',
    tags: ['night', 'study'],
    deeplink: 'https://v.douyin.com/AME-emo1/',
  },
  {
    id: 'v2',
    cover: EMOTIONS.anxious.color,
    title: '又到月底了，存款还是没动静',
    author: '@搬砖小李',
    emotion: 'anxious',
    tags: ['study', 'food'],
    deeplink: 'https://v.douyin.com/AME-anx1/',
  },
  {
    id: 'v3',
    cover: EMOTIONS.lonely.color,
    title: '搬到新城市第 30 天，还是没人陪我吃饭',
    author: '@漂着的猫',
    emotion: 'lonely',
    tags: ['food', 'travel', 'pet'],
    deeplink: 'https://v.douyin.com/AME-lon1/',
  },
  {
    id: 'v4',
    cover: EMOTIONS.tired.color,
    title: '想了一整天该不该回那条消息',
    author: '@内耗冠军',
    emotion: 'tired',
    tags: ['night', 'art'],
    deeplink: 'https://v.douyin.com/AME-tir1/',
  },
  {
    id: 'v5',
    cover: EMOTIONS.calm.color,
    title: '午后晒着太阳听了一下午歌',
    author: '@慢生活',
    emotion: 'calm',
    tags: ['music', 'healing'],
    deeplink: 'https://v.douyin.com/AME-cal1/',
  },
  {
    id: 'v6',
    cover: EMOTIONS.healing.color,
    title: '捡到一只小奶猫，今天突然就值得了',
    author: '@铲屎官日记',
    emotion: 'healing',
    tags: ['pet', 'healing'],
    deeplink: 'https://v.douyin.com/AME-hea1/',
  },
  {
    id: 'v7',
    cover: EMOTIONS.emo.color,
    title: '健身三个月，照镜子还是不满意',
    author: '@练了个寂寞',
    emotion: 'emo',
    tags: ['fitness'],
    deeplink: 'https://v.douyin.com/AME-emo2/',
  },
  {
    id: 'v8',
    cover: EMOTIONS.anxious.color,
    title: '通宵打游戏后，更空虚了',
    author: '@肝帝',
    emotion: 'anxious',
    tags: ['game', 'night'],
    deeplink: 'https://v.douyin.com/AME-anx2/',
  },
];
