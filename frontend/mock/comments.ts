import type { HollowComment } from '@/lib/types';
import { EMOTIONS } from './emotions';

// 树洞热评库：按情绪匹配的"抖音精选评论 + 来源视频"。
// 摇树时按当前心事情绪抽取，显性标注来源（@账号 + 缩略图 + 跳转）。
export const HOLLOW_COMMENTS: HollowComment[] = [
  {
    id: 'c1',
    emotion: 'emo',
    text: '丧没关系的，它只是说明你还在认真生活。歇会儿再走。',
    author: '@晚安电台',
    videoCover: EMOTIONS.emo.color,
    videoTitle: '写给每个撑不下去的深夜',
    deeplink: 'https://v.douyin.com/AME-c-emo/',
    likes: 128000,
  },
  {
    id: 'c2',
    emotion: 'anxious',
    text: '焦虑是因为你想把每件事都做好。已经很努力了，先深呼吸。',
    author: '@心理树洞',
    videoCover: EMOTIONS.anxious.color,
    videoTitle: '焦虑的时候做这 3 件事',
    deeplink: 'https://v.douyin.com/AME-c-anx/',
    likes: 96000,
  },
  {
    id: 'c3',
    emotion: 'lonely',
    text: '一个人也要好好吃饭。你不是孤独，你是在等对的人出现。',
    author: '@一人食',
    videoCover: EMOTIONS.lonely.color,
    videoTitle: '一个人住的第 100 天',
    deeplink: 'https://v.douyin.com/AME-c-lon/',
    likes: 154000,
  },
  {
    id: 'c4',
    emotion: 'tired',
    text: '别再反复回放那件事了。你已经做得够好了，放过自己。',
    author: '@停止内耗',
    videoCover: EMOTIONS.tired.color,
    videoTitle: '如何停止精神内耗',
    deeplink: 'https://v.douyin.com/AME-c-tir/',
    likes: 211000,
  },
  {
    id: 'c5',
    emotion: 'calm',
    text: '能感到平静，本身就是一种很厉害的能力。享受当下。',
    author: '@慢下来',
    videoCover: EMOTIONS.calm.color,
    videoTitle: '把日子过慢一点',
    deeplink: 'https://v.douyin.com/AME-c-cal/',
    likes: 67000,
  },
  {
    id: 'c6',
    emotion: 'healing',
    text: '今天的好心情要存起来，留着在难过的日子里取用。',
    author: '@小确幸',
    videoCover: EMOTIONS.healing.color,
    videoTitle: '生活里的微小治愈',
    deeplink: 'https://v.douyin.com/AME-c-hea/',
    likes: 89000,
  },
];

// 按情绪取热评
export function commentsByEmotion(
  emotion: HollowComment['emotion'],
): HollowComment[] {
  return HOLLOW_COMMENTS.filter((c) => c.emotion === emotion);
}
