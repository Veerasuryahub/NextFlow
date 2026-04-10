import { memo } from "react";
import { BaseNode } from "./BaseNode";
import { Crop } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export const CropImageNode = memo(({ id, data, selected }: any) => {
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);

  const onChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeData(id, { [field]: parseInt(e.target.value) || 0 });
  };

  return (
    <BaseNode
      id={id}
      data={{ label: "Crop Image", description: "Cropping using Cloudinary", ...data }}
      selected={selected}
      icon={Crop}
      iconBgColor="bg-rose-500/10 text-rose-500"
      hasInputs={true}
      hasOutputs={true}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label className="text-xs">Width</Label>
            <Input 
              type="number" 
              className="h-8 nodrag nopan text-xs" 
              placeholder="px"
              value={data.width || ""}
              onChange={onChange("width")}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Height</Label>
            <Input 
              type="number" 
              className="h-8 nodrag nopan text-xs" 
              placeholder="px"
              value={data.height || ""}
              onChange={onChange("height")}
            />
          </div>
        </div>
      </div>
    </BaseNode>
  );
});

CropImageNode.displayName = "CropImageNode";
