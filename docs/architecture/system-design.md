# 系统设计文档

## 系统整体架构

- **客户端**：H5 移动端竖屏（Next.js App Router，静态导出或 Vercel 部署），适配抖音内置浏览器 webview。
- **服务端**：Next.js API Routes（`/api/chat`），无独立后端服务；无数据库，状态存 localStorage。
- **数据层**：Zustand 持久化到 localStorage（`another-me` key）；mock 数据静态写在 `frontend/mock/`。
- **第三方依赖**：Anthropic Claude API（claude-haiku-4-5，陪聊）；抖音 deeplink（视频跳转）。
- **部署环境**：Vercel（推荐）或任意支持 Node.js 的平台。

## 核心数据流

```mermaid
flowchart TD
    Feed[信息流 /feed] -- setEmotion + setInterestTags --> Store[(Zustand Store\nlocalStorage)]
    Store -- egg.cracks / addCrack --> Hatch[孵蛋 /hatch]
    Hatch -- hatch pet → PetState --> Store
    Store -- pet / setPetMood --> Pet[分身陪聊 /pet]
    Pet -- POST emotion+tags+history --> ChatAPI[/api/chat\nClaude haiku]
    ChatAPI -- ChatResponse{reply,mood,options} --> Pet
    Store -- secrets / addSecret --> Hollow[树洞 /hollow]
    Store -- pet + emotion --> Share[分享 /share]
```

## 前端模块

| 模块 | 职责 | 输入 | 输出 | 依赖 |
| --- | --- | --- | --- | --- |
| `/feed` | 信息流、情绪打标、蛋卡片 | mock/videos | store.emotion/interestTags | mock/videos, mock/emotions |
| `/hatch` | 孵蛋动画、标签融合生宠 | store.egg/interestTags/emotion | store.pet（hatch） | lib/petFusion, PetStage |
| `/pet` | 宠物舞台、液态气泡、AI 陪聊 | store.pet/emotion | store.pet.mood（setPetMood） | PetStage, /api/chat |
| `/hollow` | 挂心事、摇树、同情绪热评 | store.secrets/emotion | store.secrets（addSecret） | mock/comments, lib/douyin |
| `/share` | Another Me 竖屏海报 | store.pet/emotion/tags | PNG 图片 | PetStage, html2canvas |
| `components/PetStage` | 宠物舞台（共享件★） | PetState, PetMood | 宠物渲染 | Rive/Lottie（轨道C升级） |
| `lib/store` | 全局状态（Zustand + persist） | — | AppState | zustand |
| `lib/petFusion` | 兴趣标签融合宠物部件 | EmotionKey, InterestTag[] | PetState | mock/petParts |
| `lib/douyin` | 抖音 UA 检测 + 视频跳转 | UA string / deeplink | boolean / void | — |

## 后端模块

| 模块 | 职责 | 输入 | 输出 | 依赖 |
| --- | --- | --- | --- | --- |
| `POST /api/chat` | 接收对话上下文，调 Claude，返回固定结构 | `{emotion, tags, history, choice}` | `ChatResponse {reply, mood, options[]}` | @anthropic-ai/sdk, lib/prompt |
| `lib/prompt` | 构造动态 System Prompt | EmotionKey, InterestTag[] | string | mock/emotions |

## 数据库模块

本 MVP 无数据库，全部状态在客户端 localStorage。

| 数据实体 | 说明 | 主要字段 | 关联关系 |
| --- | --- | --- | --- |
| AppState | Zustand 全局状态（localStorage） | emotion, interestTags, egg, pet, secrets | 全模块共享 |
| PetState | 孵出的宠物 | name, parts, mood, fromTags | AppState.pet |
| Secret | 用户挂在树洞的心事 | id, text, emotion, createdAt | AppState.secrets[] |

## 第三方服务

| 服务 | 用途 | 接入方式 | 风险 | 降级方案 |
| --- | --- | --- | --- | --- |
| Anthropic Claude API | 数字分身陪聊（claude-haiku-4-5） | `@anthropic-ai/sdk`，服务端调用，key 存 `.env.local` | 超时/限流/无 key | 返回预置 mock `ChatResponse`，前端不崩 |
| 抖音 deeplink | 树洞热评跳原视频 | `window.location.href = deeplink`，UA 检测 | 抖音外无法直接跳 | 非抖音环境显示「复制链接」提示 |
| html2canvas | 分享海报生成 PNG | 纯客户端库 | 跨域图片（已用纯色块规避） | 无（不依赖外部图） |

## 全局类型契约

核心类型见 `frontend/lib/types.ts`。**AI 返回格式固定，禁止修改：**

```ts
interface ChatResponse {
  reply: string;      // 一句共情
  mood: PetMood;      // 宠物表情状态
  options: string[];  // 2-3 个选择题选项
}
```

并行开发规则、路由归属、store schema 见 `frontend/CONTRACTS.md`。
