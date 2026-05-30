# Git 协作流程

## 分支命名规范

- 功能开发：`feature/<task-id>-<short-description>`
- 问题修复：`fix/<task-id>-<short-description>`
- 文档调整：`docs/<task-id>-<short-description>`
- 重构优化：`refactor/<task-id>-<short-description>`
- 紧急修复：`hotfix/<task-id>-<short-description>`

示例：

```text
feature/TASK-001-user-login
fix/TASK-002-api-error-handling
docs/TASK-003-update-prd
```

## Commit Message 规范

推荐使用以下格式：

```text
<type>(<scope>): <summary>
```

常用类型：

- `feat`：新增功能
- `fix`：修复问题
- `docs`：文档修改
- `style`：格式调整，不影响逻辑
- `refactor`：重构
- `test`：测试相关
- `chore`：工程配置或辅助任务

示例：

```text
docs(workflow): add git collaboration guide
```

## Pull Request 流程

1. 从最新的 `main` 或 `master` 分支创建任务分支。
2. 在任务分支完成一个明确任务。
3. 自测并更新相关文档。
4. 提交 Pull Request，并填写 PR 模板。
5. 至少一名团队成员 Review 通过后合并。
6. 合并后删除已完成的任务分支。

## Code Review 规则

Review 时重点检查：

- 是否符合需求和验收标准。
- 是否只处理一个明确任务。
- 是否存在潜在 bug、安全风险或性能问题。
- 是否破坏已有结构或公共约定。
- 是否需要补充测试、文档或截图。

## 禁止直接向 main/master 分支提交代码

- 禁止直接向 `main` 或 `master` 分支提交业务代码。
- 所有改动必须通过 Pull Request。
- 紧急修复也必须保留 PR 记录和 Review 说明。
- 推荐在 GitHub 仓库设置分支保护规则。
