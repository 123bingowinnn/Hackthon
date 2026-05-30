import type { PetMood } from "./types";

export interface JiroFrame {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface JiroFrameStep {
  id: number;
  ms: number;
}

export interface JiroAnimation {
  label: string;
  accent: string;
  motion: PetMood;
  frames: JiroFrameStep[];
}

export const JIRO_SHEET = {
  src: "/pets/jiro-spritesheet.webp",
  width: 1536,
  height: 1872,
  frameBox: { width: 198, height: 210 },
} as const;

export const JIRO_FRAMES = {
  0: { id: 0, x: 18, y: 5, width: 156, height: 198 },
  1: { id: 1, x: 209, y: 5, width: 157, height: 198 },
  2: { id: 2, x: 399, y: 5, width: 161, height: 198 },
  3: { id: 3, x: 592, y: 5, width: 160, height: 198 },
  4: { id: 4, x: 784, y: 5, width: 159, height: 198 },
  5: { id: 5, x: 977, y: 5, width: 158, height: 198 },
  6: { id: 6, x: 1349, y: 235, width: 182, height: 154 },
  7: { id: 7, x: 5, y: 236, width: 182, height: 152 },
  8: { id: 8, x: 389, y: 238, width: 182, height: 148 },
  9: { id: 9, x: 773, y: 239, width: 182, height: 146 },
  10: { id: 10, x: 581, y: 240, width: 182, height: 143 },
  11: { id: 11, x: 965, y: 242, width: 182, height: 140 },
  12: { id: 12, x: 1157, y: 243, width: 182, height: 138 },
  13: { id: 13, x: 197, y: 246, width: 182, height: 132 },
  14: { id: 14, x: 5, y: 443, width: 182, height: 154 },
  15: { id: 15, x: 1349, y: 444, width: 182, height: 152 },
  16: { id: 16, x: 965, y: 446, width: 182, height: 148 },
  17: { id: 17, x: 581, y: 447, width: 182, height: 146 },
  18: { id: 18, x: 773, y: 448, width: 182, height: 143 },
  19: { id: 19, x: 389, y: 450, width: 182, height: 140 },
  20: { id: 20, x: 197, y: 451, width: 182, height: 138 },
  21: { id: 21, x: 1157, y: 454, width: 182, height: 132 },
  22: { id: 22, x: 16, y: 629, width: 160, height: 198 },
  23: { id: 23, x: 208, y: 629, width: 159, height: 198 },
  24: { id: 24, x: 399, y: 629, width: 162, height: 198 },
  25: { id: 25, x: 595, y: 629, width: 154, height: 198 },
  26: { id: 26, x: 213, y: 837, width: 150, height: 198 },
  27: { id: 27, x: 401, y: 837, width: 157, height: 198 },
  28: { id: 28, x: 592, y: 837, width: 160, height: 198 },
  29: { id: 29, x: 5, y: 855, width: 182, height: 161 },
  30: { id: 30, x: 773, y: 855, width: 182, height: 162 },
  31: { id: 31, x: 22, y: 1045, width: 148, height: 198 },
  32: { id: 32, x: 203, y: 1045, width: 169, height: 198 },
  33: { id: 33, x: 1356, y: 1045, width: 167, height: 198 },
  34: { id: 34, x: 389, y: 1050, width: 182, height: 188 },
  35: { id: 35, x: 581, y: 1054, width: 182, height: 180 },
  36: { id: 36, x: 965, y: 1054, width: 182, height: 180 },
  37: { id: 37, x: 773, y: 1064, width: 182, height: 160 },
  38: { id: 38, x: 1157, y: 1089, width: 182, height: 110 },
  39: { id: 39, x: 19, y: 1253, width: 153, height: 198 },
  40: { id: 40, x: 208, y: 1253, width: 160, height: 198 },
  41: { id: 41, x: 397, y: 1253, width: 166, height: 198 },
  42: { id: 42, x: 593, y: 1253, width: 158, height: 198 },
  43: { id: 43, x: 796, y: 1253, width: 136, height: 198 },
  44: { id: 44, x: 982, y: 1253, width: 148, height: 198 },
  45: { id: 45, x: 22, y: 1461, width: 148, height: 198 },
  46: { id: 46, x: 403, y: 1461, width: 154, height: 198 },
  47: { id: 47, x: 591, y: 1461, width: 162, height: 198 },
  48: { id: 48, x: 787, y: 1461, width: 153, height: 198 },
  49: { id: 49, x: 197, y: 1471, width: 182, height: 177 },
  50: { id: 50, x: 965, y: 1475, width: 182, height: 170 },
  51: { id: 51, x: 27, y: 1669, width: 138, height: 198 },
  52: { id: 52, x: 200, y: 1669, width: 176, height: 198 },
  53: { id: 53, x: 410, y: 1669, width: 139, height: 198 },
  54: { id: 54, x: 596, y: 1669, width: 152, height: 198 },
  55: { id: 55, x: 795, y: 1669, width: 138, height: 198 },
  56: { id: 56, x: 985, y: 1669, width: 141, height: 198 },
} as const satisfies Record<number, JiroFrame>;

export const JIRO_MOOD_ANIMATIONS: Record<PetMood, JiroAnimation> = {
  idle: {
    label: "待机",
    accent: "#c8e84a",
    motion: "idle",
    frames: [
      { id: 0, ms: 360 },
      { id: 1, ms: 360 },
      { id: 0, ms: 360 },
      { id: 4, ms: 360 },
      { id: 5, ms: 360 },
      { id: 4, ms: 360 },
      { id: 2, ms: 180 },
      { id: 3, ms: 180 },
    ],
  },
  happy: {
    label: "开心",
    accent: "#f49ab2",
    motion: "happy",
    frames: [
      { id: 22, ms: 280 },
      { id: 23, ms: 220 },
      { id: 24, ms: 220 },
      { id: 23, ms: 220 },
      { id: 25, ms: 280 },
      { id: 23, ms: 220 },
      { id: 24, ms: 220 },
      { id: 22, ms: 280 },
    ],
  },
  sad: {
    label: "低落",
    accent: "#8bbde8",
    motion: "sad",
    frames: [
      { id: 32, ms: 360 },
      { id: 34, ms: 320 },
      { id: 35, ms: 300 },
      { id: 36, ms: 360 },
      { id: 37, ms: 420 },
      { id: 38, ms: 620 },
      { id: 37, ms: 320 },
      { id: 35, ms: 300 },
    ],
  },
  thinking: {
    label: "思考",
    accent: "#b79df2",
    motion: "thinking",
    frames: [
      { id: 39, ms: 320 },
      { id: 40, ms: 320 },
      { id: 41, ms: 340 },
      { id: 43, ms: 420 },
      { id: 44, ms: 360 },
      { id: 42, ms: 260 },
      { id: 40, ms: 320 },
    ],
  },
  excited: {
    label: "兴奋",
    accent: "#f2c14e",
    motion: "excited",
    frames: [
      { id: 7, ms: 95 },
      { id: 13, ms: 95 },
      { id: 8, ms: 95 },
      { id: 10, ms: 95 },
      { id: 9, ms: 95 },
      { id: 11, ms: 95 },
      { id: 12, ms: 95 },
      { id: 6, ms: 95 },
    ],
  },
  comfort: {
    label: "安慰",
    accent: "#8fb9a8",
    motion: "comfort",
    frames: [
      { id: 45, ms: 260 },
      { id: 46, ms: 280 },
      { id: 48, ms: 300 },
      { id: 47, ms: 360 },
      { id: 48, ms: 300 },
      { id: 55, ms: 360 },
      { id: 56, ms: 320 },
      { id: 54, ms: 320 },
    ],
  },
};
