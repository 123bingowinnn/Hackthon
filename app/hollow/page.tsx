import { Placeholder } from "@/components/Placeholder";

export default function HollowPage() {
  return (
    <Placeholder
      track="D · 树洞（降级版）"
      route="/hollow"
      uses={[
        "store.secrets / addSecret",
        "mock/comments.commentsByEmotion",
        "lib/douyin.openDouyinVideo",
      ]}
      todo={[
        "挂心事：宠物魔法投放动画",
        "摇树掉叶交互",
        "摇出一条同情绪抖音热评（缩略图 + @来源）",
        "点击缩略图 → openDouyinVideo 跳原视频",
      ]}
    />
  );
}
