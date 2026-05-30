import Link from "next/link";

// 开发导航 + 临时落地：列出 5 条并行轨道入口
const TRACKS = [
  {
    href: "/feed",
    track: "A",
    title: "信息流 · 蛋卡片",
    desc: "情绪打标 → 卡片 → 落地",
    emoji: "🥚",
  },
  {
    href: "/hatch",
    track: "B",
    title: "孵蛋 · 标签融合",
    desc: "裂纹光效 → 答案之书 → 生宠",
    emoji: "✨",
  },
  {
    href: "/pet",
    track: "C",
    title: "数字分身 · 陪聊",
    desc: "表情动作 + 液态气泡选择题",
    emoji: "🐣",
  },
  {
    href: "/hollow",
    track: "D",
    title: "树洞 · 同频热评",
    desc: "挂心事 → 摇树 → 抖音热评",
    emoji: "🌳",
  },
  {
    href: "/share",
    track: "E",
    title: "分享 · Another Me",
    desc: "宠物海报 + 标签文案",
    emoji: "📮",
  },
];

export default function Home() {
  return (
    <main className="phone-frame flex flex-col px-5 pt-14 pb-8">
      <header className="mb-8">
        <p className="text-xs font-medium tracking-[0.3em] text-brand">
          ANOTHER ME
        </p>
        <h1 className="mt-2 text-3xl font-bold">你的情绪分身</h1>
        <p className="mt-2 text-sm text-muted">
          刷到 emo 视频 → 孵一颗只属于你情绪的蛋
        </p>
      </header>

      <nav className="flex flex-col gap-3">
        {TRACKS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition active:scale-[0.98]"
          >
            <span className="text-2xl">{t.emoji}</span>
            <span className="flex-1">
              <span className="block text-sm font-semibold">{t.title}</span>
              <span className="block text-xs text-muted">{t.desc}</span>
            </span>
            <span className="text-xs font-medium text-brand">轨道 {t.track}</span>
          </Link>
        ))}
      </nav>

      <footer className="mt-auto pt-8 text-center text-xs text-muted">
        P0 地基已就绪 · 各轨道可并行开发 · 见 CONTRACTS.md
      </footer>
    </main>
  );
}
