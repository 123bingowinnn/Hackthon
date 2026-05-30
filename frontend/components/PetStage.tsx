"use client";

import type { PetMood, PetState } from "@/lib/types";

const MOOD_FACE: Record<PetMood, string> = {
  idle: "( ´ ▽ ` )",
  happy: "(≧▽≦)",
  sad: "(；ω；)",
  thinking: "(￣ ～ ￣)",
  excited: "٩(◕‿◕)۶",
  comfort: "(っ´ω`)っ",
};

interface PetStageProps {
  pet: PetState | null;
  size?: number;
}

// 共享宠物舞台 baseline（文字脸 + 部件标签）。
// 轨道 C 用 Rive/Lottie 替换为真实美术，但必须保持本组件 props 不变。
export function PetStage({ pet, size = 160 }: PetStageProps) {
  if (!pet) {
    return (
      <div
        className="flex items-center justify-center rounded-full bg-zinc-100 text-sm text-zinc-400"
        style={{ width: size, height: size }}
      >
        蛋未孵化
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: size,
          height: size,
          background:
            "radial-gradient(circle at 50% 45%, #fff7e6 0%, #ffe6b3 60%, #ffd480 100%)",
          boxShadow: "0 8px 30px rgba(255,184,76,0.35)",
        }}
      >
        <span style={{ fontSize: size * 0.22 }}>{MOOD_FACE[pet.mood]}</span>
      </div>
      <div className="text-center">
        <p className="font-semibold">{pet.name}</p>
        <p className="text-xs text-muted">
          {pet.parts.ears} · {pet.parts.eyes} · {pet.parts.body} ·{" "}
          {pet.parts.aura}
        </p>
      </div>
    </div>
  );
}
