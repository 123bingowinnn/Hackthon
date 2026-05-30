# Hackthon

Wenzhou 黑客松团队协作项目。

本仓库当前阶段只初始化项目基础协作结构，暂不包含具体业务功能实现。后续开发应先补充产品需求、架构设计、任务拆分和开发规范，再进入具体编码。

## 项目简介

本项目用于团队协作开发黑客松作品。仓库将作为产品需求、系统架构、任务管理、开发规范、AI Coding 规则和 GitHub 协作流程的统一入口。

请团队成员在开始开发前阅读：

- [产品需求文档](docs/specs/prd.md)
- [任务拆分文档](docs/specs/tasks.md)
- [系统设计文档](docs/architecture/system-design.md)
- [Git 协作流程](docs/development/git-workflow.md)
- [AI 开发规则](.trae/rules/project_rules.md)

## 技术栈

当前尚未确定具体技术栈。

后续请在本节补充：

- 前端框架：
- 后端框架：
- 数据库：
- 部署平台：
- 第三方服务：

## 本地启动方式

当前尚未配置具体工程运行环境。

后续请在本节补充：

```bash
# 1. 安装依赖

# 2. 配置环境变量

# 3. 启动开发服务
```

详细环境说明请参考 [本地环境配置](docs/development/local-setup.md)。

## 团队协作说明

团队协作入口：

- 需求与验收：[docs/specs/](docs/specs/)
- 架构与接口：[docs/architecture/](docs/architecture/)
- 开发规范：[docs/development/](docs/development/)
- AI 编码规则：[.trae/rules/](.trae/rules/)
- AI Agent 角色：[.trae/agents/](.trae/agents/)
- GitHub 协作模板：[.github/](.github/)

## 基本协作原则

- 开发前先确认需求、任务和验收标准。
- 每个分支和 Pull Request 只处理一个明确任务。
- 禁止直接向 `main` 或 `master` 分支提交代码。
- 涉及安全、权限、支付、用户数据和隐私数据的改动必须人工 Review。
- 使用 AI Coding 工具时，必须遵守 `.trae/rules/` 下的项目规则。
