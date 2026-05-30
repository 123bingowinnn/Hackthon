# CONTRACTS · 并行开发宪法

> 所有轨道照此契约开发。**改动本文件涉及的任何字段/格式，必须先在群里同步并更新本文件**，否则集成必炸。

## 一句话产品

刷到 emo 视频 → 被打标 → 推一张「蛋」卡片 → 孵出**专属你情绪的数字分身** → 它陪你聊 →（把心事挂树洞，摇出同情绪的抖音热评）→ 分享 Another Me。

```
[信息流] 情绪打标 → 蛋卡片 → /hatch 孵蛋(裂纹+光效+答案之书+标签融合)
   → /pet 分身陪聊(表情+液态气泡选择题) → /hollow 树洞(挂心事/摇树/抖音热评) → /share 分享
```

## 目录结构

```
app/
  page.tsx        开发导航 + 临时落地
  feed/           轨道 A
  hatch/          轨道 B
  pet/            轨道 C
  hollow/         轨道 D
  share/          轨道 E
  api/chat/       轨道 C2（AI 后端，待建）
components/
  PhoneFrame.tsx  竖屏容器
  PetStage.tsx    ★共享件：宠物舞台（轨道 C 升级，props 不许改）
  Placeholder.tsx 占位页模板
lib/
  types.ts        ★全部类型契约
  store.ts        ★全局 zustand store + useHasHydrated
  petFusion.ts    标签融合 baseline（hatchPet）
  douyin.ts       抖音 UA 检测 + 视频跳转
mock/
  emotions.ts     情绪元数据（色/文案/emoji）
  tags.ts         兴趣标签 label/emoji
  petParts.ts     标签→部件 贡献表
  videos.ts       信息流视频（含打标）
  comments.ts     树洞热评（按情绪）
```

## 路由归属（一人/一 agent 一条，物理隔离）

| 轨道 | 页面/目录 | 只动这里 | 依赖契约 |
|---|---|---|---|
| A 推送闭环 | `app/feed/` | feed 内组件 | `mock/videos` `mock/emotions` `store.setEmotion/setInterestTags` |
| B 孵蛋 | `app/hatch/` | hatch 内组件 | `store.egg/addCrack/hatch` `store.interestTags` `petFusion.hatchPet` |
| C 分身 | `app/pet/` + `components/PetStage` | pet 内组件 + PetStage | `store.pet/setPetMood` `POST /api/chat` |
| C2 AI 后端 | `app/api/chat/` | 仅此路由 | `ChatResponse` 契约 |
| D 树洞 | `app/hollow/` | hollow 内组件 | `store.secrets/addSecret` `comments.commentsByEmotion` `douyin.openDouyinVideo` |
| E 分享 | `app/share/` | share 内组件 | `store.pet/emotion` `douyin.copyLink` |

## 全局 Store（`lib/store.ts`）

```ts
useAppStore: {
  emotion: EmotionKey | null
  interestTags: InterestTag[]
  egg: { cracks: number(0-3); hatched: boolean }
  pet: PetState | null
  secrets: Secret[]
  // actions（immutable）
  setEmotion, setInterestTags, addCrack, hatch, setPetMood, addSecret, reset
}
```

- 持久化到 localStorage（key=`another-me`），刷新不丢。
- **读持久化状态前先 `useHasHydrated()`**，否则 SSR hydration 会报警。
- 要加字段：先在本文件登记 → 改 `types.ts AppState` → 改 store。

## AI 返回契约（前后端共用，禁止改结构）

`POST /api/chat` 返回：

```ts
interface ChatResponse {
  reply: string;     // 一句共情
  mood: PetMood;     // 宠物表情：idle|happy|sad|thinking|excited|comfort
  options: string[]; // 2-3 个选择题选项
}
```

前端（轨道 C）拿到后：`reply` 进气泡、`options` 渲染成气泡按钮、`mood` 传给 `PetStage`。
后端（C2）System Prompt 必须按 `[人设] + [情绪场景] + [兴趣标签]` 注入，且只输出上面这个 JSON。

## 设计 Token（白底极简）

| 用途 | Tailwind 类 / 变量 |
|---|---|
| 背景/前景 | `bg-background` `text-foreground` |
| 次要文字 | `text-muted` |
| 描边 | `border-line` |
| 品牌色 | `text-brand` / `bg-brand`（#ffb84c） |
| 情绪色 | `bg-emo/anxious/lonely/tired/calm/healing` 或运行时 `EMOTIONS[key].color` |
| 容器 | 每屏最外层用 `.phone-frame`（或 `<PhoneFrame>`） |

基调：白底、留白多、不堆元素、圆角大、情绪色点缀而非铺满。

## 共享件：PetStage

宠物在 B/C/D/E 都会出现。**由轨道 C 统一升级为正式美术（Rive）**，其他轨道一律用 `<PetStage pet={...} />`，不要各画各的。升级时 **props 签名不变**：`{ pet: PetState | null; size?: number }`。

## 协作纪律

1. 只动自己轨道目录；碰 `lib/` `mock/` `components/` 共享件先喊一声。
2. 全部先用 mock 跑通自己，**不等别人**（AI 没好就用假 `ChatResponse`）。
3. 提交信息：`feat(feed): ...` `feat(hatch): ...`，类型见提交规范。

## worktree 并行（AI agent / 多人皆可）

```bash
# 在 another-me 仓库根目录，地基提交后：
git worktree add ../am-feed   -b feat/feed
git worktree add ../am-hatch  -b feat/hatch
git worktree add ../am-pet    -b feat/pet
git worktree add ../am-hollow -b feat/hollow
git worktree add ../am-share  -b feat/share
# 各 worktree 独立开发，最后合回主分支
```
