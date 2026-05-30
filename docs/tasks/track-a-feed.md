# 轨道 A · 推送闭环（`/feed`）

**目标**：模拟抖音信息流，每条视频被「情绪打标」，做出会动的「蛋」推送卡片，点击后写入情绪+标签并跳孵蛋页。这是整个产品的入口和「推送闭环」演示亮点。

**工作量**：中　|　**文件范围**：`app/feed/page.tsx` + `app/feed/` 下自建组件

## 依赖契约

```tsx
import { VIDEOS } from "@/mock/videos";          // VideoCard[]：含 emotion/tags/cover/title/author/deeplink
import { EMOTIONS } from "@/mock/emotions";       // Record<EmotionKey, {label,color,soft,emoji,hook}>
import { TAG_LABEL, TAG_EMOJI } from "@/mock/tags";
import { useAppStore } from "@/lib/store";        // setEmotion, setInterestTags
import { useRouter } from "next/navigation";      // push("/hatch")
```

## 任务清单

1. **信息流列表**：竖屏可滚动，渲染 `VIDEOS`。每条卡片：`cover`（情绪色 hex，渲染成色块/渐变）+ `title` + `author` + 情绪 chip（`EMOTIONS[v.emotion]` 的 emoji+label，背景用 `.soft`）。
2. **情绪打标可视化**：卡片上显式标出「识别到情绪：X · 标签：#xx #xx」，让评委一眼看到「刷到的视频被打标」。
3. **「蛋」推送卡片**：在信息流顶部或穿插一张特殊卡——蛋的图形 + 钩子文案（取 `EMOTIONS[emotion].hook`）+ CTA「孵化我的情绪分身」。蛋要有吸引动画（呼吸/浮动/微光）。
4. **点击落地**：点蛋卡片 → `setEmotion(emotion)` + `setInterestTags(tags)` → `router.push("/hatch")`。
5. **触发源**（可选）：顶部展示「你刚刷到的这条视频」，让打标→推送的因果更清楚。

## 验收 / Demo

滚动信息流能看到打标；点蛋卡片后跳 `/hatch`，且 store 里有了 `emotion` 和 `interestTags`（去 /hatch 能用）。

## 技术建议

- 纯 React + Tailwind + CSS keyframes。蛋呼吸动画：`scale` + `box-shadow` 循环。
- 色块封面：`style={{ background: v.cover }}` 或加渐变。
- 竖屏 9:16 卡片观感，贴近抖音。
