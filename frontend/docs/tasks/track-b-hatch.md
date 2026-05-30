# 轨道 B · 孵蛋（`/hatch`）★核心炫技

**目标**：蛋待机动画 → 点 1-3 下递增裂纹+光效 → 答案之书翻页 → 兴趣标签融合生宠 → 宠物亮相 → 跳 `/pet`。这是「视觉动画」演示亮点的主战场。

**工作量**：高　|　**文件范围**：`app/hatch/page.tsx` + `app/hatch/` 下自建组件

## 依赖契约

```tsx
import { useAppStore, useHasHydrated } from "@/lib/store";
// egg{cracks,hatched}, addCrack(), hatch(pet), interestTags, emotion
import { hatchPet } from "@/lib/petFusion";   // hatchPet(emotion, tags): PetState
import { PetStage } from "@/components/PetStage";
import { useRouter } from "next/navigation";
```

## 任务清单

1. **蛋待机**：呼吸光晕动画（CSS）。
2. **点击交互**：每点一下 `addCrack()`，`egg.cracks` 0→1→2→3；对应裂纹分层逐级显现，每级配不同光效（颜色更亮/范围更大）。
3. **触发孵化**：`cracks` 到 3 → 进入孵化序列。
4. **答案之书翻页**：一本书翻页的炫酷过渡动画；书页上可闪现 `interestTags`（「融合中…音乐 × 夜猫子」）。
5. **标签融合生宠**：调 `hatchPet(emotion, interestTags)` 得到 `PetState` → `hatch(pet)` 写入 store。
6. **宠物亮相**：用 `<PetStage pet={pet} />` 展示，名字+部件，CTA「去见见 TA」→ `router.push("/pet")`。

## 验收 / Demo

点 3 下裂纹递增 → 翻书动画 → 孵出宠物（部件由 `interestTags` 决定，换标签换形象）→ 跳 `/pet`。刷新后 `store.pet` 仍在。

## 技术建议

- 裂纹：分层 SVG/透明 PNG 按 `cracks` 显隐；光效：`radial-gradient` + `blur` + `opacity` 动画。
- 答案之书：先用 CSS 3D `rotateY` 翻页；行有余力换 Lottie（AE 导出）。
- 入口前置校验：若 `!emotion`（直接进的），给个默认情绪或引导回 `/feed`。

## 共享件纪律

宠物正式美术由**轨道 C 统一升级 `PetStage`**。本轨道**先用现有 PetStage baseline** 展示孵化结果，不要另画一套宠物，避免和 C 割裂。
