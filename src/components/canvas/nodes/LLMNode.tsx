import { memo } from "react";
import { BaseNode } from "./BaseNode";
import { Sparkles } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useWorkflowStore } from "@/store/workflowStore";

export const LLMNode = memo(({ id, data, selected }: any) => {
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);

  const onChangeSystemPrompt = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateNodeData(id, { systemPrompt: e.target.value });
  };

  const onModelChange = (value: string) => {
    updateNodeData(id, { model: value });
  };

  return (
    <BaseNode
      id={id}
      data={{ label: "Run LLM", description: "Gemini AI execution", ...data }}
      selected={selected}
      icon={Sparkles}
      iconBgColor="bg-purple-500/10 text-purple-500"
      hasInputs={true}
      hasOutputs={true}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label className="text-xs">Model</Label>
          <Select value={data.model || "gemini-1.5-flash"} onValueChange={onModelChange}>
            <SelectTrigger className="w-full text-xs">
              <SelectValue placeholder="Select a model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gemini-1.5-flash">Gemini 1.5 Flash</SelectItem>
              <SelectItem value="gemini-1.5-pro">Gemini 1.5 Pro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-xs">System Prompt (Optional)</Label>
          <Textarea
            placeholder="You are a helpful assistant..."
            className="min-h-[60px] resize-y nodrag nopan text-sm"
            value={data.systemPrompt || ""}
            onChange={onChangeSystemPrompt}
          />
        </div>
      </div>
    </BaseNode>
  );
});

LLMNode.displayName = "LLMNode";
