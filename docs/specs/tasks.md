# 任务拆分文档

## 任务列表

| 任务 ID | 任务名称 | 任务说明 | 负责人 | 优先级 | 依赖关系 | 当前状态 |
| --- | --- | --- | --- | --- | --- | --- |
| TASK-001 | 前端地基 & 并行契约 | Next.js 初始化、路由骨架、全局 store、mock 数据、共享组件、CONTRACTS.md | 待分配 | P0 | 无 | Done |
| TASK-002 | 轨道A：信息流打标 & 蛋卡片 | `/feed` 页：竖屏信息流、情绪打标可视化、会动的蛋卡片、点击落地 | 待分配 | P0 | TASK-001 | Todo |
| TASK-003 | 轨道B：孵蛋动画 | `/hatch` 页：点击裂纹+光效、答案之书翻页、标签融合生宠、宠物亮相 | 待分配 | P0 | TASK-001 | Todo |
| TASK-004 | 轨道C：数字分身陪聊 & PetStage | `/pet` 页：升级 PetStage 宠物美术（Rive/Lottie）、液态气泡选择题、接 AI 陪聊 | 待分配 | P0 | TASK-001、TASK-006 | Todo |
| TASK-005 | 轨道D：树洞（降级版） | `/hollow` 页：挂心事、摇树掉叶、同情绪抖音热评弹出+跳转 | 待分配 | P1 | TASK-001 | Todo |
| TASK-006 | 轨道C2：AI 聊天后端 | `/api/chat`：Claude haiku、动态 System Prompt、固定 JSON 输出、兜底降级 | 待分配 | P0 | TASK-001 | Todo |
| TASK-007 | 轨道E：分享 Another Me | `/share` 页：竖屏海报（html2canvas）、文案、保存到相册、抖音适配 | 待分配 | P1 | TASK-001、TASK-004 | Todo |

## 负责人

> 请团队成员在此认领任务并填写 GitHub 用户名。

| 成员 | 角色 | 负责范围 | GitHub 用户名 |
| --- | --- | --- | --- |
| 待补充 | 前端 | 轨道 A / B | 待补充 |
| 待补充 | 前端 | 轨道 C / D / E | 待补充 |
| 待补充 | 后端 | 轨道 C2（AI 接口） | 待补充 |

## 优先级

- P0：MVP 必须完成，阻塞核心演示或核心链路。
- P1：重要功能，建议在 MVP 后尽快完成。
- P2：增强功能，可延后实现。

## 依赖关系

| 任务 ID | 依赖任务 | 依赖原因 | 是否阻塞 |
| --- | --- | --- | --- |
| TASK-002 | TASK-001 | 需要 mock/videos、store.setEmotion | 是 |
| TASK-003 | TASK-001 | 需要 store.egg/addCrack/hatch、petFusion | 是 |
| TASK-004 | TASK-001 | 需要 PetStage 共享组件、store.pet | 是 |
| TASK-004 | TASK-006 | 接 /api/chat；C2 未完成时用 mockChat 兜底，非阻塞 | 否 |
| TASK-005 | TASK-001 | 需要 mock/comments、store.secrets | 是 |
| TASK-006 | TASK-001 | 独立服务，只依赖 ChatResponse 契约 | 否 |
| TASK-007 | TASK-001 | 需要 store.pet/emotion | 是 |
| TASK-007 | TASK-004 | 需要正式宠物美术（PetStage）；可先用 baseline | 否 |

## 并行分配说明

TASK-001（地基）已完成，以下任务可**立即并行**：

- TASK-002（A）、TASK-003（B）：互不干扰，各做各路由。
- TASK-006（C2 后端）：完全独立，不依赖其他轨道。
- TASK-005（D）：独立，可并行。

TASK-004（C）等 TASK-006 接口，但可先用 `mockChat` 兜底，实际也可并行。

**唯一需要串行的节点**：PetStage 正式美术（TASK-004 负责），B/D/E 先用 baseline，TASK-004 完成后一换即可。

## 各轨道开发细节

详细开发 brief（依赖契约 / 任务清单 / 验收 / 技术建议）见：

- `frontend/docs/tasks/README.md`（通用规则）
- `frontend/docs/tasks/track-a-feed.md`（轨道 A）
- `frontend/docs/tasks/track-b-hatch.md`（轨道 B）
- `frontend/docs/tasks/track-c-pet.md`（轨道 C）
- `frontend/docs/tasks/track-c2-api.md`（轨道 C2）
- `frontend/docs/tasks/track-d-hollow.md`（轨道 D）
- `frontend/docs/tasks/track-e-share.md`（轨道 E）
