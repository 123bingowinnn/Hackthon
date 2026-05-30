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
const REVEAL_MS = 5200;
const EGG_SRC = "/eggs/golden-egg-cutout.png";
const EGG_W = 370;
const EGG_H = 469;
const IDLE_SEQUENCE: JiroFrameStep[] = [
  { id: 0, ms: 360 },
  { id: 1, ms: 360 },
  { id: 4, ms: 360 },
  { id: 5, ms: 360 },
];
const HELLO_SEQUENCE: JiroFrameStep[] = [...JIRO_MOOD_ANIMATIONS.happy.frames];

interface EggPose {
  x: number;
  bottom: number;
  rotation: number;
  scale: number;
}

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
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

function phaseProgress(t: number, start: number, end: number): number {
  return clamp((t - start) / (end - start));
}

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

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * 0.18, y - r * 0.18);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + r * 0.18, y + r * 0.18);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r * 0.18, y + r * 0.18);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - r * 0.18, y - r * 0.18);
  ctx.closePath();
  ctx.fill();
}

function drawBackground(ctx: CanvasRenderingContext2D, elapsed: number) {
  const pulse = Math.sin(elapsed * 0.003) * 0.5 + 0.5;
  const bg = ctx.createLinearGradient(0, 0, 0, SCENE.height);
  bg.addColorStop(0, "#fffdf8");
  bg.addColorStop(0.58, "#f8f4e8");
  bg.addColorStop(1, "#f0f4ec");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SCENE.width, SCENE.height);

  ctx.fillStyle = `rgba(242,193,78,${0.08 + pulse * 0.04})`;
  ctx.beginPath();
  ctx.ellipse(360, 380, 210 + pulse * 10, 236 + pulse * 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(26,26,26,0.06)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    const y = 500 + i * 22;
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.bezierCurveTo(170, y - 20, 274, y + 22, 414, y - 8);
    ctx.bezierCurveTo(534, y - 34, 618, y + 16, 690, y - 4);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(242,193,78,0.42)";
  [
    [132, 230, 18],
    [586, 204, 14],
    [602, 492, 12],
    [148, 498, 12],
  ].forEach(([x, y, r], index) => {
    ctx.globalAlpha = 0.32 + Math.sin(elapsed * 0.004 + index) * 0.16;
    drawStar(ctx, x, y, r);
  });
  ctx.globalAlpha = 1;
}

function getEggPose(elapsed: number, t: number): EggPose {
  const shake = easeInOut(phaseProgress(t, 0.05, 0.42));
  const calmAfterBreak = 1 - phaseProgress(t, 0.48, 0.72);
  return {
    x: 360 + Math.sin(elapsed * 0.017) * 9 * shake * calmAfterBreak,
    bottom: 590 + Math.sin(elapsed * 0.014) * 5 * shake * calmAfterBreak,
    rotation:
      Math.sin(elapsed * 0.012) * (0.025 + shake * 0.08) * calmAfterBreak,
    scale: 1 + Math.sin(elapsed * 0.009) * 0.014 * calmAfterBreak,
  };
}

function strokeCrackShape(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(-18, -382);
  ctx.lineTo(2, -360);
  ctx.lineTo(-8, -338);
  ctx.lineTo(12, -314);
  ctx.lineTo(4, -288);
  ctx.lineTo(30, -258);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -359);
  ctx.lineTo(36, -374);
  ctx.lineTo(62, -352);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-6, -337);
  ctx.lineTo(-42, -350);
  ctx.lineTo(-68, -324);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(11, -314);
  ctx.lineTo(46, -304);
  ctx.lineTo(72, -276);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(4, -288);
  ctx.lineTo(-28, -270);
  ctx.lineTo(-44, -238);
  ctx.stroke();
}

function drawCracksAndLight(
  ctx: CanvasRenderingContext2D,
  elapsed: number,
  crackT: number,
  breakT: number,
) {
  if (crackT <= 0.02) return;

  const crackAlpha = crackT * (1 - breakT * 0.35);
  const flash = Math.max(0, Math.sin(elapsed * 0.02)) * crackT;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(2, -323, 8, 2, -323, 142);
  glow.addColorStop(0, `rgba(255,235,158,${0.44 * crackT})`);
  glow.addColorStop(0.45, `rgba(245,190,58,${0.28 * crackT})`);
  glow.addColorStop(1, "rgba(245,190,58,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(2, -323, 142, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = `rgba(245,190,58,${0.2 + flash * 0.18})`;
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 12; i += 1) {
    const angle = -Math.PI * 0.86 + i * (Math.PI * 1.6 / 11);
    const start = 34 + (i % 3) * 4;
    const end = 82 + Math.sin(elapsed * 0.007 + i) * 13;
    ctx.beginPath();
    ctx.moveTo(2 + Math.cos(angle) * start, -323 + Math.sin(angle) * start);
    ctx.lineTo(2 + Math.cos(angle) * end, -323 + Math.sin(angle) * end);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = crackAlpha;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.globalCompositeOperation = "lighter";
  ctx.shadowColor = "rgba(245,190,58,0.82)";
  ctx.shadowBlur = 16;
  ctx.strokeStyle = "rgba(245,190,58,0.28)";
  ctx.lineWidth = 10;
  strokeCrackShape(ctx);

  ctx.shadowBlur = 0;
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "rgba(116,78,21,0.76)";
  ctx.lineWidth = 2.6;
  strokeCrackShape(ctx);
  ctx.strokeStyle = "rgba(255,233,150,0.88)";
  ctx.lineWidth = 1.1;
  strokeCrackShape(ctx);
  ctx.restore();
}

function clipLeftShell(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(-EGG_W / 2, -EGG_H);
  ctx.lineTo(-18, -382);
  ctx.lineTo(2, -360);
  ctx.lineTo(-8, -338);
  ctx.lineTo(12, -314);
  ctx.lineTo(4, -288);
  ctx.lineTo(30, -258);
  ctx.lineTo(10, -160);
  ctx.lineTo(2, 0);
  ctx.lineTo(-EGG_W / 2, 0);
  ctx.closePath();
}

function clipRightShell(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(-18, -382);
  ctx.lineTo(EGG_W / 2, -EGG_H);
  ctx.lineTo(EGG_W / 2, 0);
  ctx.lineTo(2, 0);
  ctx.lineTo(10, -160);
  ctx.lineTo(30, -258);
  ctx.lineTo(4, -288);
  ctx.lineTo(12, -314);
  ctx.lineTo(-8, -338);
  ctx.lineTo(2, -360);
  ctx.closePath();
}

function drawShellHalf(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  side: "left" | "right",
  breakT: number,
) {
  const direction = side === "left" ? -1 : 1;
  const fall = phaseProgress(breakT, 0.62, 1);

  ctx.save();
  ctx.translate(direction * 92 * breakT, -30 * breakT + fall * 18);
  ctx.rotate(direction * 0.2 * breakT);
  if (side === "left") {
    clipLeftShell(ctx);
  } else {
    clipRightShell(ctx);
  }
  ctx.clip();
  ctx.globalAlpha = 1 - fall * 0.32;
  ctx.drawImage(image, -EGG_W / 2, -EGG_H, EGG_W, EGG_H);
  ctx.restore();
}

function drawFragments(ctx: CanvasRenderingContext2D, elapsed: number, breakT: number) {
  if (breakT <= 0.04) return;

  const fade = 1 - phaseProgress(breakT, 0.76, 1) * 0.42;
  const fragments = [
    { x: -22, y: -355, dx: -70, dy: -58, r: -0.8, s: 18 },
    { x: 18, y: -365, dx: 54, dy: -70, r: 0.64, s: 16 },
    { x: -48, y: -326, dx: -88, dy: -18, r: -0.5, s: 14 },
    { x: 46, y: -322, dx: 86, dy: -26, r: 0.72, s: 15 },
    { x: -18, y: -288, dx: -54, dy: 28, r: -1.1, s: 13 },
    { x: 34, y: -278, dx: 58, dy: 24, r: 1.2, s: 12 },
    { x: -82, y: -242, dx: -72, dy: 50, r: -0.35, s: 12 },
    { x: 92, y: -230, dx: 66, dy: 46, r: 0.38, s: 12 },
  ];

  ctx.save();
  ctx.globalAlpha = fade;
  fragments.forEach((fragment, index) => {
    const flutter = Math.sin(elapsed * 0.006 + index) * 5;
    const x = fragment.x + fragment.dx * breakT;
    const y = fragment.y + fragment.dy * breakT + flutter;
    const s = fragment.s * (1 - breakT * 0.12);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(fragment.r * breakT + flutter * 0.012);
    ctx.fillStyle = "rgba(255,239,180,0.94)";
    ctx.strokeStyle = "rgba(224,151,27,0.76)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.86, s * 0.5);
    ctx.lineTo(-s * 0.78, s * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
}

function drawBurst(ctx: CanvasRenderingContext2D, elapsed: number, crackT: number, breakT: number) {
  const intensity = Math.max(crackT * 0.4, breakT);
  if (intensity <= 0.02) return;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const bloom = ctx.createRadialGradient(0, -312, 0, 0, -312, 230);
  bloom.addColorStop(0, `rgba(255,238,166,${0.34 * intensity})`);
  bloom.addColorStop(0.33, `rgba(245,190,58,${0.22 * intensity})`);
  bloom.addColorStop(1, "rgba(245,190,58,0)");
  ctx.fillStyle = bloom;
  ctx.beginPath();
  ctx.arc(0, -312, 230, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = `rgba(255,233,150,${0.3 * breakT})`;
  ctx.lineWidth = 3;
  for (let i = 0; i < 20; i += 1) {
    const angle = i * (Math.PI * 2 / 20) + Math.sin(elapsed * 0.002) * 0.12;
    const start = 42 + (i % 4) * 7;
    const end = 130 + Math.sin(elapsed * 0.004 + i) * 22;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * start, -312 + Math.sin(angle) * start);
    ctx.lineTo(Math.cos(angle) * end, -312 + Math.sin(angle) * end);
    ctx.stroke();
  }
  ctx.restore();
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

function drawCat(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  elapsed: number,
  t: number,
) {
  const catT = easeOut(phaseProgress(t, 0.52, 0.9));
  if (catT <= 0) return;

  const alpha = phaseProgress(catT, 0, 0.22);
  const scale = lerp(0.32, 1.05, catT);
  const bottom = lerp(-44, 18, easeInOut(catT));
  const hop = -Math.sin(catT * Math.PI) * 22;
  const sequence = catT > 0.62 ? HELLO_SEQUENCE : IDLE_SEQUENCE;
  const frame = frameAt(sequence, elapsed);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "rgba(26,26,26,0.13)";
  ctx.beginPath();
  ctx.ellipse(0, bottom + 10, 92 * scale, 20 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  drawPetFrame(ctx, image, frame, 0, bottom, scale, hop, Math.sin(elapsed * 0.002) * 0.02);
  ctx.restore();
}

function drawRevealEgg(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  elapsed: number,
  t: number,
  catImage: HTMLImageElement,
) {
  const pose = getEggPose(elapsed, t);
  const crackT = easeInOut(phaseProgress(t, 0.1, 0.42));
  const breakT = easeOut(phaseProgress(t, 0.38, 0.68));
  const wholeAlpha = 1 - phaseProgress(t, 0.4, 0.54);

  ctx.save();
  ctx.translate(pose.x, pose.bottom);
  ctx.rotate(pose.rotation);
  ctx.scale(pose.scale, pose.scale);

  ctx.fillStyle = "rgba(26,26,26,0.12)";
  ctx.beginPath();
  ctx.ellipse(0, 20, 132, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = `rgba(242,193,78,${0.08 + crackT * 0.08})`;
  ctx.beginPath();
  ctx.ellipse(0, -EGG_H * 0.47, EGG_W * 0.56, EGG_H * 0.52, 0, 0, Math.PI * 2);
  ctx.fill();

  if (wholeAlpha > 0.02) {
    ctx.globalAlpha = wholeAlpha;
    ctx.drawImage(image, -EGG_W / 2, -EGG_H, EGG_W, EGG_H);
    ctx.globalAlpha = 1;
  }

  drawCracksAndLight(ctx, elapsed, crackT, breakT);
  drawBurst(ctx, elapsed, crackT, breakT);
  drawCat(ctx, catImage, elapsed, t);

  if (breakT > 0.02) {
    drawShellHalf(ctx, image, "left", breakT);
    drawShellHalf(ctx, image, "right", breakT);
    drawFragments(ctx, elapsed, breakT);
  }

  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Unable to load image: ${src}`));
    image.src = src;
  });
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  eggImage: HTMLImageElement,
  catImage: HTMLImageElement,
  elapsed: number,
) {
  const t = clamp(elapsed / REVEAL_MS);
  ctx.clearRect(0, 0, SCENE.width, SCENE.height);
  drawBackground(ctx, elapsed);
  drawRevealEgg(ctx, eggImage, elapsed, t, catImage);
}

function RevealCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameRequest = 0;
    let cancelled = false;

    Promise.all([loadImage(EGG_SRC), loadImage(JIRO_SHEET.src)]).then(
      ([eggImage, catImage]) => {
        if (cancelled) return;
        ctx.imageSmoothingEnabled = true;
        let startedAt = 0;

        const render = (now: number) => {
          if (startedAt === 0) startedAt = now;
          drawScene(ctx, eggImage, catImage, now - startedAt);
          frameRequest = requestAnimationFrame(render);
        };

        frameRequest = requestAnimationFrame(render);
      },
    );

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameRequest);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hatch-egg-canvas"
      width={SCENE.width}
      height={SCENE.height}
      aria-hidden="true"
    />
  );
}

export function HatchRevealAnimation() {
  return (
    <main className="phone-frame hatch-egg-page">
      <section className="hatch-egg-hero">
        <RevealCanvas />
        <nav className="hatch-egg-nav" aria-label="主要导航">
          <Link href="/hatch">ANOTHER ME</Link>
          <Link href="/pet">小猫</Link>
        </nav>
        <div className="hatch-egg-copy">
          <p className="hatch-egg-eyebrow">WORLD OPENING</p>
          <h1>它醒来了</h1>
          <p>蛋壳碎开的那一刻，小猫会从金光里出现，正式进入你的世界。</p>
          <div className="hatch-egg-actions" style={{ pointerEvents: "auto" }}>
            <Link
              href="/pet"
              className="jiro-primary-action"
              style={{ pointerEvents: "auto" }}
            >
              见见小猫
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
