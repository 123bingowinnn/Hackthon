# 轨道任务卡 · 认领即开工

> 并行开发的任务分发。**动手前必读仓库根目录 [CONTRACTS.md](../../CONTRACTS.md)** —— 路由归属、store、AI 契约、设计 token 都在那。

## 卡片索引

| 卡 | 轨道 | 路由 | 工作量 | 文件 |
|---|---|---|---|---|
| A | 推送闭环 | `/feed` | 中 | [track-a-feed.md](./track-a-feed.md) |
| B | 孵蛋（核心炫技） | `/hatch` | 高 | [track-b-hatch.md](./track-b-hatch.md) |
| C | 数字分身陪聊（核心） | `/pet` | 高 | [track-c-pet.md](./track-c-pet.md) |
| C2 | AI 后端 | `/api/chat` | 中 | [track-c2-api.md](./track-c2-api.md) |
| D | 树洞（降级版） | `/hollow` | 中 | [track-d-hollow.md](./track-d-hollow.md) |
| E | 分享 Another Me | `/share` | 中 | [track-e-share.md](./track-e-share.md) |

依赖关系：A→B→C 是主线串联（靠 store 串，不靠代码耦合）。D、E 几乎独立。C2 完全独立（C 没它也能用 mock 跑）。

## 认领规则

- **一人/一 agent 一张卡**，只动卡里「文件范围」列的目录。
- 碰 `lib/` `mock/` `components/` 共享件，先在群里喊。
- 用 git worktree 隔离：

```bash
git worktree add ../am-feed   -b feat/feed
git worktree add ../am-hatch  -b feat/hatch
git worktree add ../am-pet    -b feat/pet
git worktree add ../am-hollow -b feat/hollow
git worktree add ../am-share  -b feat/share
```

## 读写全局状态（所有卡通用）

```tsx
"use client";
import { useAppStore, useHasHydrated } from "@/lib/store";

function MyPage() {
  const hydrated = useHasHydrated();         // 读持久化状态前先等 hydrate
  const emotion = useAppStore((s) => s.emotion);
  const setEmotion = useAppStore((s) => s.setEmotion);
  if (!hydrated) return null;                // 避免 SSR mismatch
  // ...
}
```

可用 state/actions 见 `lib/types.ts` 的 `AppState`：
`emotion / interestTags / egg / pet / secrets` + `setEmotion / setInterestTags / addCrack / hatch / setPetMood / addSecret / reset`。

## Definition of Done（每张卡都要满足）

- [ ] 照 CONTRACTS.md 契约开发，未经约定不改共享件
- [ ] 先用 mock 跑通自己，不依赖别人未完成的部分
- [ ] 自己路由 `pnpm build` 不报错、`tsc` 无类型错
- [ ] 移动端竖屏 OK，底部留安全区（`.phone-frame` 已处理）
- [ ] 白底极简，情绪色点缀而非铺满
- [ ] 提交格式 `feat(feed): ...` / `feat(hatch): ...`
