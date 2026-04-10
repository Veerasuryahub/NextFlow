import { memo } from "react";
import { BaseNode } from "./BaseNode";
import { Film } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export const ExtractFrameNode = memo(({ id, data, selected }: any) => {
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeData(id, { timeOffset: parseFloat(e.target.value) || 0 });
  };

  return (
    <BaseNode
      id={id}
      data={{ label: "Extract Frame", description: "Extract from Video", ...data }}
      selected={selected}
      icon={Film}
      iconBgColor="bg-yellow-500/10 text-yellow-500"
      hasInputs={true}
      hasOutputs={true}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label className="text-xs">Time Offset (Seconds)</Label>
          <Input 
            type="number" 
            className="h-8 nodrag nopan text-xs" 
            placeholder="e.g. 2.5"
            step="0.1"
            value={data.timeOffset || ""}
            onChange={onChange}
          />
        </div>
      </div>
    </BaseNode>
  );
});

ExtractFrameNode.displayName = "ExtractFrameNode";
