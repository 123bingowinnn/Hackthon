# 轨道 C2 · AI 后端（`/api/chat`）

**目标**：Next API route，接收情绪+标签+对话，调 Claude，按「人设 + 情绪场景 + 兴趣标签」输出**严格 JSON** `ChatResponse`。完全独立，可与 C 并行。

**工作量**：中　|　**文件范围**：`app/api/chat/route.ts` + `lib/prompt.ts` + `.env.local`

## 接口契约（与轨道 C 对齐，禁止改结构）

```ts
// 入参
{ emotion: EmotionKey; tags: InterestTag[]; history: {role:"user"|"pet"; content:string}[]; choice?: string }
// 出参（lib/types.ts ChatResponse）
{ reply: string; mood: PetMood; options: string[] }   // mood ∈ idle|happy|sad|thinking|excited|comfort
```

## 任务清单

1. `app/api/chat/route.ts`：`export async function POST(req)`，解析入参，调模型，返回 `ChatResponse` JSON。
2. `lib/prompt.ts`：构造 System Prompt =
   `[宠物人设基调] + [当前情绪场景：取 EMOTIONS[emotion] 的 label/氛围] + [用户兴趣标签 → 性格微调] + [严格输出格式：只返回 {reply:一句共情, mood, options:2-3个}]`。
3. 调 **Claude**（`@anthropic-ai/sdk`），model 用 `claude-haiku-4-5`（陪聊够用、快、省）。
4. **强制 JSON**：用 tool use（定义一个 `reply` tool 带 schema）最稳；解析失败兜底成安全回复。
5. **env**：`ANTHROPIC_API_KEY` 放 `.env.local`（已被 .gitignore 忽略，别提交）。
6. **兜底**：无 key / 超时 / 异常 → 返回一个 mock `ChatResponse`，保证前端不崩。

## 验收 / Demo

`curl -X POST localhost:3210/api/chat -d '{...}'`：不同 `emotion` 返回结构正确、风格不同的 JSON；无 key 时返回 mock 不报错。

## 技术建议

- `@anthropic-ai/sdk`；tool use 强制 schema；用 prompt caching 缓存固定的人设段落。
- 参考全局技能 `claude-api`（含 Python/TS 缓存、tool use 范式）。
- 安全：key 只在服务端读 `process.env`，绝不出现在客户端 bundle。
