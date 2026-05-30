'use client';

// ============================================================
// 抖音适配工具：内置浏览器检测 + 视频跳转
// ============================================================

// 是否在抖音/字节系 webview 内打开
export function isInDouyin(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent.toLowerCase();
  return /aweme|bytedancewebview|musical_ly|toutiaomicroapp|douyin/.test(ua);
}

// 跳转抖音视频（deeplink 短链）。抖音内直接调起，外部走网页降级。
export function openDouyinVideo(deeplink: string): void {
  if (typeof window === 'undefined') return;
  window.location.href = deeplink;
}

// 复制分享链接（外部环境降级用）
export async function copyLink(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
