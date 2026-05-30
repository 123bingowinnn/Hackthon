import { Placeholder } from "@/components/Placeholder";

export default function SharePage() {
  return (
    <Placeholder
      track="E · 分享"
      route="/share"
      uses={["store.pet", "store.emotion", "lib/douyin.copyLink"]}
      todo={[
        "Another Me 竖屏海报（宠物形象 + 标签 + 文案）",
        "html2canvas 生成图 → 保存到相册",
        "抖音内/外分享降级（JSSDK / 复制链接）",
        "文案下功夫，引导二次传播",
      ]}
    />
  );
}
