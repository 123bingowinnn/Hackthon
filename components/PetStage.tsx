"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  JIRO_FRAMES,
  JIRO_MOOD_ANIMATIONS,
  JIRO_SHEET,
  type JiroAnimation,
} from "@/lib/jiroSprites";
import type { PetState } from "@/lib/types";

interface PetStageProps {
  pet: PetState | null;
  size?: number;
}

function useSpriteFrame(animation: JiroAnimation): number {
  const [slot, setSlot] = useState(0);

  useEffect(() => {
    let frameRequest = 0;
    const startedAt = performance.now();
    const totalMs = animation.frames.reduce((sum, frame) => sum + frame.ms, 0);

    const tick = (now: number) => {
      const elapsed = (now - startedAt) % totalMs;
      let cursor = 0;
      let nextSlot = 0;

      for (let i = 0; i < animation.frames.length; i += 1) {
        cursor += animation.frames[i].ms;
        if (elapsed < cursor) {
          nextSlot = i;
          break;
        }
      }

      setSlot((current) => (current === nextSlot ? current : nextSlot));
      frameRequest = requestAnimationFrame(tick);
    };

    frameRequest = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameRequest);
  }, [animation]);

  return animation.frames[slot]?.id ?? animation.frames[0].id;
}

export function PetStage({ pet, size = 160 }: PetStageProps) {
  const mood = pet?.mood ?? "idle";
  const animation = JIRO_MOOD_ANIMATIONS[mood] ?? JIRO_MOOD_ANIMATIONS.idle;
  const frameId = useSpriteFrame(animation);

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

  const frame =
    JIRO_FRAMES[frameId as keyof typeof JIRO_FRAMES] ?? JIRO_FRAMES[0];
  const scale = Math.min(
    size / JIRO_SHEET.frameBox.width,
    size / JIRO_SHEET.frameBox.height,
  );
  const moodClass = `jiro-motion-${animation.motion}`;

  const stageStyle = {
    width: size,
    height: size,
    "--jiro-accent": animation.accent,
  } as CSSProperties;

  const spriteStyle: CSSProperties = {
    width: frame.width,
    height: frame.height,
    backgroundImage: `url(${JIRO_SHEET.src})`,
    backgroundPosition: `-${frame.x}px -${frame.y}px`,
    backgroundSize: `${JIRO_SHEET.width}px ${JIRO_SHEET.height}px`,
    transform: `translateX(-50%) scale(${scale})`,
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="jiro-stage"
        data-mood={pet.mood}
        style={stageStyle}
        aria-label={`${pet.name}：${animation.label}`}
      >
        <div className={`jiro-sprite-motion ${moodClass}`}>
          <div className="jiro-sprite-frame" style={spriteStyle} />
        </div>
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
