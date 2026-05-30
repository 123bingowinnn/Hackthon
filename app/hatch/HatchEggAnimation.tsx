"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const SCENE = { width: 720, height: 720 };
const LOOP_MS = 5200;
const EGG_SRC = "/eggs/golden-egg-cutout.png";

interface EggPose {
  x: number;
  bottom: number;
  rotation: number;
  scale: number;
}

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function phaseProgress(t: number, start: number, end: number): number {
  return clamp((t - start) / (end - start));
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

  ctx.fillStyle = `rgba(242,193,78,${0.06 + pulse * 0.03})`;
  ctx.beginPath();
  ctx.ellipse(360, 380, 206 + pulse * 12, 232 + pulse * 8, 0, 0, Math.PI * 2);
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

  ctx.fillStyle = "rgba(242,193,78,0.46)";
  [
    [132, 230, 18],
    [586, 204, 14],
    [602, 492, 12],
    [148, 498, 12],
  ].forEach(([x, y, r], index) => {
    ctx.globalAlpha = 0.35 + Math.sin(elapsed * 0.004 + index) * 0.18;
    drawStar(ctx, x, y, r);
  });
  ctx.globalAlpha = 1;
}

function getEggPose(elapsed: number, localT: number): EggPose {
  const shakeIn = easeInOut(phaseProgress(localT, 0.08, 0.52));
  const hatchPulse = easeInOut(phaseProgress(localT, 0.36, 0.9));
  const tremor = Math.sin(elapsed * 0.032) * 0.018 * hatchPulse;
  const rotation = Math.sin(elapsed * 0.011) * (0.024 + shakeIn * 0.06) + tremor;
  const x = 360 + Math.sin(elapsed * 0.016) * 9 * shakeIn;
  const bottom = 590 + Math.sin(elapsed * 0.014) * 5 * shakeIn;
  const scale = 1 + Math.sin(elapsed * 0.008) * 0.014;

  return { x, bottom, rotation, scale };
}

function drawEgg(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  elapsed: number,
  localT: number,
) {
  const pose = getEggPose(elapsed, localT);
  const hatchPulse = easeInOut(phaseProgress(localT, 0.32, 0.8));

  ctx.save();
  ctx.translate(pose.x, pose.bottom);
  ctx.rotate(pose.rotation);
  ctx.scale(pose.scale, pose.scale);

  const eggW = 370;
  const eggH = 469;

  ctx.fillStyle = `rgba(242,193,78,${0.06 + hatchPulse * 0.07})`;
  ctx.beginPath();
  ctx.ellipse(0, -eggH * 0.47, eggW * 0.55, eggH * 0.51, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.drawImage(image, -eggW / 2, -eggH, eggW, eggH);

  ctx.fillStyle = "rgba(26,26,26,0.11)";
  ctx.beginPath();
  ctx.ellipse(0, 20, 130, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  drawCracksAndLight(ctx, elapsed, hatchPulse * 0.72);
  ctx.restore();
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

function drawCrackPath(ctx: CanvasRenderingContext2D, alpha: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.globalCompositeOperation = "lighter";
  ctx.shadowColor = "rgba(245,190,58,0.78)";
  ctx.shadowBlur = 16;
  ctx.strokeStyle = "rgba(245,190,58,0.24)";
  ctx.lineWidth = 10;
  strokeCrackShape(ctx);

  ctx.shadowBlur = 0;
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "rgba(116,78,21,0.7)";
  ctx.lineWidth = 2.5;
  strokeCrackShape(ctx);

  ctx.strokeStyle = "rgba(255,229,144,0.86)";
  ctx.lineWidth = 1.1;
  strokeCrackShape(ctx);
  ctx.restore();
}

function drawCracksAndLight(
  ctx: CanvasRenderingContext2D,
  elapsed: number,
  hatchPulse: number,
) {
  if (hatchPulse <= 0.02) return;

  const crackAlpha = hatchPulse;
  const flash = Math.max(0, Math.sin(elapsed * 0.018)) * hatchPulse;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(2, -323, 10, 2, -323, 122);
  glow.addColorStop(0, `rgba(255,233,150,${0.34 * hatchPulse})`);
  glow.addColorStop(0.42, `rgba(245,190,58,${0.2 * hatchPulse})`);
  glow.addColorStop(1, "rgba(245,190,58,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(2, -323, 122, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = `rgba(245,190,58,${0.17 + flash * 0.13})`;
  ctx.lineWidth = 2;
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI * 0.78 + i * (Math.PI * 1.45 / 9);
    const start = 42 + (i % 3) * 3;
    const end = 78 + Math.sin(elapsed * 0.006 + i) * 10;
    ctx.beginPath();
    ctx.moveTo(2 + Math.cos(angle) * start, -323 + Math.sin(angle) * start);
    ctx.lineTo(2 + Math.cos(angle) * end, -323 + Math.sin(angle) * end);
    ctx.stroke();
  }
  ctx.restore();

  drawCrackPath(ctx, crackAlpha);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 14; i += 1) {
    const drift = (elapsed * 0.036 + i * 22) % 100;
    const angle = -Math.PI * 0.76 + i * 0.23;
    const radius = 16 + drift;
    const x = 2 + Math.cos(angle) * radius + Math.sin(i) * 5;
    const y = -323 + Math.sin(angle) * radius - drift * 0.12;
    ctx.globalAlpha = hatchPulse * (1 - drift / 118) * 0.72;
    ctx.fillStyle = i % 2 ? "#ffe996" : "#f5be3a";
    ctx.fillRect(x, y, 3.5, 3.5);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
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
  elapsed: number,
) {
  const localT = (elapsed % LOOP_MS) / LOOP_MS;
  ctx.clearRect(0, 0, SCENE.width, SCENE.height);
  drawBackground(ctx, elapsed);
  drawEgg(ctx, eggImage, elapsed, localT);
}

function EggCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameRequest = 0;
    let cancelled = false;

    loadImage(EGG_SRC).then(
      (eggImage) => {
        if (cancelled) return;
        ctx.imageSmoothingEnabled = true;
        let startedAt = 0;

        const render = (now: number) => {
          if (startedAt === 0) startedAt = now;
          drawScene(ctx, eggImage, now - startedAt);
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

export function HatchEggAnimation() {
  return (
    <main className="phone-frame hatch-egg-page">
      <section className="hatch-egg-hero">
        <EggCanvas />
        <nav className="hatch-egg-nav" aria-label="主要导航">
          <Link href="/">ANOTHER ME</Link>
          <Link href="/pet">小猫</Link>
        </nav>
        <div className="hatch-egg-copy">
          <p className="hatch-egg-eyebrow">HATCHING SIGNAL</p>
          <h1>准备孵化</h1>
          <p>这颗蛋已经听见你了。按下按钮以后，它才会真正破壳，生成那只小猫。</p>
          <div className="hatch-egg-actions" style={{ pointerEvents: "auto" }}>
            <Link
              href="/hatch/reveal"
              className="jiro-primary-action"
              style={{ pointerEvents: "auto" }}
            >
              进入你的世界
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
