# Another Me · 你的情绪分身

抖音黑客松 MVP。刷到 emo 视频 → 孵一颗只属于你情绪的蛋 → 数字分身陪你聊 → 树洞同频共鸣 → 分享 Another Me。

## 技术栈

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Zustand · H5 移动端竖屏

## 启动

```bash
pnpm install
pnpm dev   # http://localhost:3000
```

首页是开发导航，可进入 5 条并行轨道：`/feed` `/hatch` `/pet` `/hollow` `/share`。

## 并行开发

**动手前先读 [CONTRACTS.md](./CONTRACTS.md)** —— 路由归属、全局 store、AI 返回契约、设计 token、共享件约定都在那。各轨道照契约开发，先用 mock 跑通自己，不等别人。

## 目录

- `lib/` 契约层：`types.ts`（类型）`store.ts`（状态）`petFusion.ts` `douyin.ts`
- `mock/` 假数据：情绪 / 标签 / 视频 / 树洞热评 / 宠物部件
- `components/` 共享组件：`PhoneFrame` `PetStage`(★) `Placeholder`
- `app/<track>/` 各轨道页面
