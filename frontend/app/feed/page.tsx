import { Placeholder } from "@/components/Placeholder";

export default function FeedPage() {
  return (
    <Placeholder
      track="A · 推送闭环"
      route="/feed"
      uses={[
        "mock/videos",
        "mock/emotions",
        "store.setEmotion / setInterestTags",
      ]}
      todo={[
        "情绪打标 mock 引擎（视频 → 情绪+标签）",
        "模拟抖音信息流列表（竖屏卡片）",
        "蛋卡片：动画封面 + 钩子文案 + 情绪 chip",
        "点击卡片 → 写入 store → 跳 /hatch",
      ]}
    />
  );
}
