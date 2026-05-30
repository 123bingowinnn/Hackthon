import type { ReactNode } from "react";

// 竖屏手机容器：移动端全屏，桌面居中成手机条（样式见 globals.css .phone-frame）
export function PhoneFrame({ children }: { children: ReactNode }) {
  return <div className="phone-frame">{children}</div>;
}
