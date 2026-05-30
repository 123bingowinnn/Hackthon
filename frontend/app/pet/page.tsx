import { Placeholder } from "@/components/Placeholder";

export default function PetPage() {
  return (
    <Placeholder
      track="C · 数字分身（核心）"
      route="/pet"
      uses={[
        "store.pet / setPetMood",
        "components/PetStage",
        "POST /api/chat → ChatResponse",
      ]}
      todo={[
        "PetStage 升级：Rive 多套表情动作",
        "液态气泡对话框（选择题交互）",
        "接 /api/chat：渲染 reply + options + mood",
        "情绪/标签注入，体现千人千面",
      ]}
    />
  );
}
