# Another Me · 你的情绪分身

**Wenzhou 黑客松** · 抖音赛道 MVP

刷到 emo 视频 → 孵一颗只属于你情绪的蛋 → 数字分身陪你聊 → 树洞同频共鸣 → 分享 Another Me。

请团队成员在开始开发前阅读：

- [产品需求文档](docs/specs/prd.md)
- [任务拆分文档](docs/specs/tasks.md)（含并行分配说明）
- [系统设计文档](docs/architecture/system-design.md)
- [Git 协作流程](docs/development/git-workflow.md)
- [AI 开发规则](.trae/rules/project_rules.md)
- **[前端并行开发契约](frontend/CONTRACTS.md)** ← 动手前必读

## 技术栈

- **前端框架**：Next.js 16 (App Router) + React 19 + TypeScript
- **样式**：Tailwind CSS v4
- **状态管理**：Zustand（localStorage 持久化）
- **动画**：Rive（宠物）/ Lottie（孵蛋序列）/ CSS keyframes
- **后端框架**：Next.js API Routes（无独立服务）
- **数据库**：无（localStorage）
- **部署平台**：Vercel
- **第三方服务**：Anthropic Claude API（claude-haiku-4-5 陪聊）

## 本地启动方式

```bash
# 1. 进入前端目录
cd frontend

# 2. 安装依赖
pnpm install

# 3. 配置环境变量
cp .env.example .env.local
# 填写 ANTHROPIC_API_KEY（没有也能跑，AI 降级为 mock）

# 4. 启动开发服务
pnpm dev   # http://localhost:3000
```

首页是开发导航，点进各轨道路由开始开发。

## 项目结构

```
.
├── frontend/               # 前端 Next.js 项目
│   ├── app/                # 页面路由
│   │   ├── page.tsx        # 开发导航
│   │   ├── feed/           # 轨道A：信息流
│   │   ├── hatch/          # 轨道B：孵蛋
│   │   ├── pet/            # 轨道C：数字分身
│   │   ├── hollow/         # 轨道D：树洞
│   │   ├── share/          # 轨道E：分享
│   │   └── api/chat/       # 轨道C2：AI 后端
│   ├── components/         # 共享组件（PetStage★）
│   ├── lib/                # 契约层（types/store/petFusion/douyin）
│   ├── mock/               # Mock 数据
│   ├── docs/tasks/         # 各轨道开发 brief
│   └── CONTRACTS.md        # 并行开发宪法
└── docs/                   # 项目文档
```

## 团队协作说明

- 需求与验收：[docs/specs/](docs/specs/)
- 架构与接口：[docs/architecture/](docs/architecture/)
- 开发规范：[docs/development/](docs/development/)
- AI 编码规则：[.trae/rules/](.trae/rules/)
- GitHub 协作模板：[.github/](.github/)

## 基本协作原则

- 开发前先读 `frontend/CONTRACTS.md`，确认路由归属和接口契约。
- 每个分支和 Pull Request 只处理一个明确任务（对应 TASK-XXX）。
- **禁止直接向 `main` 分支提交代码**，必须走 PR。
- 分支命名：`feature/TASK-00X-short-description`。
- 碰共享件（`lib/` `mock/` `components/`）先在群里同步。
