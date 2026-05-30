# 轨道 C · 数字分身陪聊（`/pet`）★核心

**目标**：宠物舞台（丰富表情动作）+ 液态气泡选择题 + 接 AI 陪聊，体现「情绪场景 + 人设 + 千人千面」。「情绪陪伴」演示亮点的主战场。**本轨道还负责把共享件 `PetStage` 升级成正式美术。**

**工作量**：高　|　**文件范围**：`app/pet/page.tsx` + `app/pet/` 组件 + `components/PetStage.tsx`(★)

## 依赖契约

```tsx
import { useAppStore, useHasHydrated } from "@/lib/store";
// pet, setPetMood(mood), emotion, interestTags
import { PetStage } from "@/components/PetStage";
import type { ChatResponse } from "@/lib/types"; // { reply, mood, options[] }
// POST /api/chat  → ChatResponse （轨道 C2 提供；没好时用本地 mock）
```

## 任务清单

1. **升级 PetStage**：从文字脸 baseline → 正式宠物美术。推荐 **Rive** 状态机（一个 `.riv` 管 `idle/happy/sad/thinking/excited/comfort` 多套表情动作），`pet.mood` 驱动状态切换。无 Rive 资产时先用 Lottie / 多帧 PNG / CSS。**保持 props 不变**：`{ pet: PetState | null; size?: number }`。
2. **聊天界面**：竖屏，上方宠物舞台，下方对话区。
3. **液态气泡**：玻璃质感 + SVG goo filter；AI 的 `reply` 进气泡，`options` 渲染成从气泡冒出的可点按钮（**选择题交互，不打字**）。
4. **接 `/api/chat`**：点 option → `POST { emotion, tags, history, choice }` → 拿 `ChatResponse` → 渲染 `reply` + 新 `options` + `setPetMood(resp.mood)`。
5. **开场白**：进页面按 `emotion` 自动发第一句共情 + 初始 options（可前端预置，不必等接口）。
6. **分流入口**：CTA 去 `/hollow`（挂心事）和 `/share`（分享）。

## 验收 / Demo

宠物有表情、点选项能多轮对话、表情随 `mood` 变、不同 `emotion` 开场不同。**AI 挂了用 mock `ChatResponse` 兜底，断网也能演完整对话。**

## 技术建议

- Rive：`@rive-app/react-canvas`，rive.app 找/改开源宠物（"pet hatch" 关键词）。
- 液态气泡：SVG `feGaussianBlur` + `feColorMatrix`（goo effect）。
- `history` 用本地 state 存，POST 时带上。
- 先写一个本地 `mockChat(emotion, choice): ChatResponse`，C2 没好就用它，接口好了一行切换。
