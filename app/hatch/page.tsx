import { Placeholder } from "@/components/Placeholder";

export default function HatchPage() {
  return (
    <Placeholder
      track="B · 孵蛋（核心炫技）"
      route="/hatch"
      uses={[
        "store.egg / addCrack / hatch",
        "store.interestTags",
        "lib/petFusion.hatchPet",
      ]}
      todo={[
        "蛋待机呼吸 + 光晕动画",
        "点 1-3 下：递增裂纹 + 对应光效",
        "孵化动画：答案之书翻页",
        "标签融合生宠 → 调 hatchPet → 写 store.pet",
        "孵出宠物亮相 → 跳 /pet",
      ]}
    />
  );
}
