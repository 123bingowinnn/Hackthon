# 轨道 D · 树洞（`/hollow`）降级版

**目标**：挂心事（宠物魔法投放）→ 摇树掉叶 → 弹出一条**同情绪抖音热评**（缩略图 + @来源 + 可跳原视频）。「树洞共鸣」演示亮点。**做到能演一条完整路径即止，不做完整社交系统。**

**工作量**：中　|　**文件范围**：`app/hollow/page.tsx` + `app/hollow/` 组件

## 依赖契约

```tsx
import { useAppStore, useHasHydrated } from "@/lib/store";
// secrets, addSecret(s), emotion, pet
import { commentsByEmotion } from "@/mock/comments"; // (emotion) => HollowComment[]
import { openDouyinVideo, isInDouyin } from "@/lib/douyin";
import { PetStage } from "@/components/PetStage";     // 用 baseline 即可
```

`HollowComment`：`{ text, author, videoCover(色块), videoTitle, deeplink, likes }`。

## 任务清单

1. **树场景**：一棵树（CSS/SVG/插画）+ 氛围背景。
2. **挂心事**：输入框写心事 → 点「挂上去」→ 宠物把心事变成发光叶子/光点投到树上（魔法动画）→ `addSecret({ id, text, emotion, createdAt: Date.now() })`。
3. **摇树**：点击「摇一摇」（可选接 `DeviceMotion` 真摇手机）→ 树叶飘落动画。
4. **摇出热评**：从 `commentsByEmotion(emotion)` 抽一条 → 卡片展示 `text` + `@author` + 来源视频缩略图（`videoCover` 色块）+ `videoTitle` + `likes`。
5. **显性来源 + 跳转**：缩略图/「看原视频」按钮 → `openDouyinVideo(deeplink)`；`isInDouyin()` 为 false 时降级（提示「在抖音中打开」或复制链接）。
6. 自己挂的心事也能在树上看到（读 `secrets`，可选）。

## 验收 / Demo

挂心事（刷新仍在）→ 摇树掉叶 → 弹出当前情绪的抖音热评卡片（带缩略图和来源）→ 点击尝试跳抖音。

## 技术建议

- 落叶：多个绝对定位元素 + 随机 `animation-delay` 的飘落 keyframes。
- 缩略图用 `videoCover` 色块，角标 emoji，体现「来自抖音」。
- **deeplink 跳转是核心抖音适配点**，缩略图+@来源体现「引用真实内容、可溯源」。
