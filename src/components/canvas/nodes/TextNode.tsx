import { memo } from "react";
import { BaseNode } from "./BaseNode";
import { Type } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useWorkflowStore } from "@/store/workflowStore";

export const TextNode = memo(({ id, data, selected }: any) => {
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);

  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateNodeData(id, { text: e.target.value });
  };

  return (
    <BaseNode
      id={id}
      data={{ label: "Text", description: "Static text input", ...data }}
      selected={selected}
      icon={Type}
      iconBgColor="bg-blue-500/10 text-blue-500"
      hasInputs={false}
      hasOutputs={true}
    >
      <div className="space-y-2">
        <Textarea
          placeholder="Enter text..."
          className="min-h-[80px] resize-y nodrag nopan text-sm"
          value={data.text || ""}
          onChange={onChange}
        />
      </div>
    </BaseNode>
  );
});

TextNode.displayName = "TextNode";
