# 轨道 E · 分享 Another Me（`/share`）

**目标**：把宠物形象 + 情绪/兴趣标签 + 走心文案做成竖屏海报，可保存/分享，引导二次传播。传播裂变的关键。

**工作量**：中　|　**文件范围**：`app/share/page.tsx` + `app/share/` 组件（装 `html2canvas`）

## 依赖契约

```tsx
import { useAppStore, useHasHydrated } from "@/lib/store";  // pet, emotion, interestTags
import { EMOTIONS } from "@/mock/emotions";
import { TAG_LABEL, TAG_EMOJI } from "@/mock/tags";
import { copyLink, isInDouyin } from "@/lib/douyin";
import { PetStage } from "@/components/PetStage";
```

## 任务清单

1. **海报版式**（竖屏 9:16）：宠物大图（`<PetStage pet size={220} />`）+ 名字 + 情绪标签（`EMOTIONS[emotion]`）+ 兴趣标签 chips + 一句走心文案 + 产品 logo / 二维码占位。
2. **文案下功夫**：按 `emotion` 生成有传播力的 slogan，预置 6 套情绪文案（emo/anxious/lonely/tired/calm/healing 各一句）。
3. **生成图片**：`html2canvas` 把海报 DOM → PNG。
4. **保存/分享**：
   - 抖音内（`isInDouyin()`）→ 引导「保存到相册，去发布」（最稳路径）。
   - 抖音外 → 下载 PNG + `copyLink()` 复制邀请链接。
5. **CTA**：「邀请好友也孵一只 Another Me」。

## 验收 / Demo

能生成一张好看的竖屏海报 PNG 并保存；文案随 `emotion` 不同；标签正确展示。

## 技术建议

- `html2canvas`（`pnpm add html2canvas`）；注意跨域图——纯色块/本地资源无忧。
- 海报用绝对定位精确排版，固定像素尺寸（如 1080×1920 缩放预览）。
- 抖音适配：分享走「保存到相册 → 手动发布」，比依赖 JSSDK 稳；`isInDouyin` 区分文案与按钮。
