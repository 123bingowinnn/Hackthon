import Link from "next/link";

interface PlaceholderProps {
  track: string; // 轨道，如 "A · 推送闭环"
  route: string;
  owner?: string;
  uses: string[]; // 依赖的契约（store / mock）
  todo: string[]; // 待办清单
}

// 各轨道占位页统一样式：写清依赖契约和待办，方便并行接手后替换。
export function Placeholder({ track, route, owner, uses, todo }: PlaceholderProps) {
  return (
    <main className="phone-frame flex flex-col px-5 pt-12 pb-8">
      <Link href="/" className="text-sm text-muted">
        ← 返回导航
      </Link>

      <div className="mt-6">
        <p className="text-xs font-medium tracking-[0.2em] text-brand">
          轨道 {track}
        </p>
        <h1 className="mt-1 text-2xl font-bold">{route}</h1>
        {owner && <p className="mt-1 text-sm text-muted">负责人：{owner}</p>}
      </div>

      <section className="mt-8">
        <p className="text-sm font-medium text-muted">依赖契约</p>
        <ul className="mt-2 flex flex-col gap-1">
          {uses.map((u) => (
            <li key={u} className="text-sm">
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs">
                {u}
              </code>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <p className="text-sm font-medium text-muted">待办</p>
        <ul className="mt-2 flex flex-col gap-1.5">
          {todo.map((t) => (
            <li key={t} className="text-sm">
              ☐ {t}
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-auto pt-8 text-center text-xs text-muted">
        占位页 · 替换为正式实现
      </p>
    </main>
  );
}
