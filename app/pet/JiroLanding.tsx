"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  JIRO_FRAMES,
  JIRO_MOOD_ANIMATIONS,
  JIRO_SHEET,
  type JiroFrame,
  type JiroFrameStep,
} from "@/lib/jiroSprites";

const SCENE = { width: 720, height: 720 };
const ENTER_MS = 1750;
const POST_ENTER_LOOP_MS = 5600;

const CALM_SEQUENCE: JiroFrameStep[] = [
  { id: 0, ms: 420 },
  { id: 1, ms: 420 },
  { id: 4, ms: 420 },
  { id: 5, ms: 420 },
  { id: 2, ms: 180 },
  { id: 3, ms: 180 },
];

const GREET_SEQUENCE: JiroFrameStep[] = [
  { id: 22, ms: 360 },
  { id: 25, ms: 360 },
  { id: 22, ms: 360 },
];

const ENTER_SEQUENCE: JiroFrameStep[] = [
  ...JIRO_MOOD_ANIMATIONS.excited.frames,
];

function frameAt(sequence: JiroFrameStep[], elapsed: number): JiroFrame {
  const totalMs = sequence.reduce((sum, frame) => sum + frame.ms, 0);
  const local = elapsed % totalMs;
  let cursor = 0;

  for (const step of sequence) {
    cursor += step.ms;
    if (local < cursor) {
      return JIRO_FRAMES[step.id as keyof typeof JIRO_FRAMES];
    }
  }

  return JIRO_FRAMES[sequence[0].id as keyof typeof JIRO_FRAMES];
}

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function phase(elapsed: number) {
  if (elapsed < ENTER_MS) {
    return { name: "enter", pt: elapsed / ENTER_MS };
  }

  const t = ((elapsed - ENTER_MS) % POST_ENTER_LOOP_MS) / POST_ENTER_LOOP_MS;
  if (t < 0.24) return { name: "greet", pt: t / 0.24 };
  if (t < 0.52) return { name: "listen", pt: (t - 0.24) / 0.28 };
  if (t < 0.76) return { name: "comfort", pt: (t - 0.52) / 0.24 };
  return { name: "idle", pt: (t - 0.76) / 0.24 };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawPetFrame(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  frame: JiroFrame,
  cx: number,
  bottom: number,
  scale: number,
  extraY = 0,
  rotation = 0,
) {
  const drawWidth = frame.width * scale;
  const drawHeight = frame.height * scale;

  ctx.save();
  ctx.translate(cx, bottom + extraY);
  ctx.rotate(rotation);
  ctx.drawImage(
    image,
    frame.x,
    frame.y,
    frame.width,
    frame.height,
    -drawWidth / 2,
    -drawHeight,
    drawWidth,
    drawHeight,
  );
  ctx.restore();
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  elapsed: number,
) {
  const current = phase(elapsed);
  const bob = Math.sin(elapsed * 0.006) * 6;
  const pulse = Math.sin(elapsed * 0.003) * 0.5 + 0.5;

  ctx.clearRect(0, 0, SCENE.width, SCENE.height);

  const sky = ctx.createLinearGradient(0, 0, 0, SCENE.height);
  sky.addColorStop(0, "#fffdf8");
  sky.addColorStop(0.56, "#f6f4ee");
  sky.addColorStop(1, "#e8f1ed");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SCENE.width, SCENE.height);

  ctx.fillStyle = "rgba(200,232,74,0.14)";
  ctx.beginPath();
  ctx.ellipse(444, 316, 178 + pulse * 8, 150 + pulse * 5, -0.28, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(26,26,26,0.08)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const y = 430 + i * 26;
    ctx.beginPath();
    ctx.moveTo(50, y);
    ctx.bezierCurveTo(180, y - 26, 292, y + 24, 430, y - 12);
    ctx.bezierCurveTo(536, y - 40, 620, y + 14, 690, y - 8);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255,255,255,0.72)";
  [
    [450, 118, 138, 46, "soft reply"],
    [470, 278, 154, 46, "mood sync"],
    [432, 558, 130, 46, "tiny ritual"],
  ].forEach(([x, y, w, h, text], index) => {
    const lift = Math.sin(elapsed * 0.002 + index) * 8;
    drawRoundedRect(ctx, Number(x), Number(y) + lift, Number(w), Number(h), 8);
    ctx.fill();
    ctx.fillStyle = index === 1 ? "#e89ba8" : "#1a1a1a";
    ctx.font = "600 18px system-ui";
    ctx.fillText(String(text), Number(x) + 18, Number(y) + lift + 29);
    ctx.fillStyle = "rgba(255,255,255,0.72)";
  });

  for (let i = 0; i < 18; i += 1) {
    const x = 72 + ((i * 83 + elapsed * 0.018) % 590);
    const y = 162 + Math.sin(elapsed * 0.002 + i) * 28 + (i % 4) * 44;
    ctx.fillStyle = i % 3 === 0 ? "#c8e84a" : i % 3 === 1 ? "#e89ba8" : "#8fb9a8";
    ctx.globalAlpha = 0.18 + (i % 3) * 0.08;
    ctx.fillRect(x, y, 7, 7);
  }
  ctx.globalAlpha = 1;

  let cx = 472;
  let bottom = 640;
  let scale = 1.2;
  let rotation = Math.sin(elapsed * 0.002) * 0.025;

  if (current.name === "enter") {
    cx = lerp(-170, 472, easeOut(current.pt));
    bottom = lerp(646, 640, easeOut(current.pt));
    scale = lerp(1.12, 1.2, easeOut(current.pt));
    rotation = -0.02 + Math.sin(current.pt * Math.PI * 2) * 0.025;
  } else if (current.name === "greet") {
    cx = 472 + Math.sin(current.pt * Math.PI * 2) * 10;
    bottom = 636 - Math.sin(current.pt * Math.PI) * 16;
    rotation = Math.sin(current.pt * Math.PI * 2) * 0.04;
  } else if (current.name === "listen") {
    cx = lerp(472, 452, easeInOut(current.pt));
    bottom = 640 + Math.sin(current.pt * Math.PI) * 7;
    rotation = -0.04 * Math.sin(current.pt * Math.PI);
  } else if (current.name === "comfort") {
    cx = lerp(452, 476, easeInOut(current.pt));
    bottom = 642 - Math.sin(current.pt * Math.PI) * 8;
    scale = 1.2 + Math.sin(current.pt * Math.PI) * 0.04;
  }

  ctx.fillStyle = "rgba(26,26,26,0.13)";
  ctx.beginPath();
  ctx.ellipse(cx, bottom + 9, 120, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  let petSequence = CALM_SEQUENCE;
  if (current.name === "enter") petSequence = ENTER_SEQUENCE;
  else if (current.name === "greet") petSequence = GREET_SEQUENCE;
  else if (current.name === "listen") petSequence = JIRO_MOOD_ANIMATIONS.thinking.frames;
  else if (current.name === "comfort") petSequence = JIRO_MOOD_ANIMATIONS.comfort.frames;

  const frame = frameAt(petSequence, elapsed);
  drawPetFrame(ctx, image, frame, cx, bottom, scale, bob, rotation);
}

function LandingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameRequest = 0;
    const image = new Image();
    image.src = JIRO_SHEET.src;
    let startedAt = 0;

    const render = (now: number) => {
      if (startedAt === 0) startedAt = now;
      drawScene(ctx, image, now - startedAt);
      frameRequest = requestAnimationFrame(render);
    };

    image.onload = () => {
      frameRequest = requestAnimationFrame(render);
    };

    return () => cancelAnimationFrame(frameRequest);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="jiro-landing-canvas"
      width={SCENE.width}
      height={SCENE.height}
      aria-hidden="true"
    />
  );
}

export function JiroLanding() {
  return (
    <main className="phone-frame jiro-landing">
      <section className="jiro-landing-hero">
        <LandingCanvas />
        <nav className="jiro-landing-nav" aria-label="主要导航">
          <Link href="/">ANOTHER ME</Link>
          <Link href="/hatch">孵化</Link>
        </nav>
        <div className="jiro-landing-copy">
          <p className="jiro-landing-eyebrow">EMOTION COMPANION</p>
          <h1>Another Me</h1>
          <p>
            把刷到的情绪，养成一只会回应你的小猫。它会记住你的低落、
            兴奋和沉默，然后用刚刚好的方式靠近。
          </p>
          <div className="jiro-landing-actions">
            <Link href="/hatch" className="jiro-primary-action">
              进入你的世界
            </Link>
          </div>
        </div>
      </section>

      <section className="jiro-landing-strip" aria-label="产品亮点">
        <div>
          <span>01</span>
          <p>情绪打标</p>
        </div>
        <div>
          <span>02</span>
          <p>标签生宠</p>
        </div>
        <div>
          <span>03</span>
          <p>陪伴回复</p>
        </div>
      </section>
    </main>
  );
}
