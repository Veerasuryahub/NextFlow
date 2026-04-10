import { memo } from "react";
import { BaseNode } from "./BaseNode";
import { Image } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
import { Button } from "@/components/ui/button";

export const ImageUploadNode = memo(({ id, data, selected }: any) => {
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);

  const simulateUpload = () => {
    // In actual implementation, we would integrate Uploadcare widget here
    updateNodeData(id, { 
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
      fileName: "sample_image.jpg" 
    });
  };

  return (
    <BaseNode
      id={id}
      data={{ label: "Image Input", description: "Upload an image", ...data }}
      selected={selected}
      icon={Image}
      iconBgColor="bg-emerald-500/10 text-emerald-500"
      hasInputs={false}
      hasOutputs={true}
    >
      <div className="space-y-4">
        {data.imageUrl ? (
          <div className="relative rounded-md overflow-hidden bg-muted aspect-video flex items-center justify-center group">
            <img 
              src={data.imageUrl} 
              alt="Uploaded" 
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Button size="sm" variant="secondary" onClick={simulateUpload}>
                Change
              </Button>
            </div>
          </div>
        ) : (
          <div className="h-32 border-2 border-dashed border-border rounded-md flex flex-col items-center justify-center gap-2 bg-muted/20">
            <Button size="sm" variant="outline" onClick={simulateUpload}>
              Select Image
            </Button>
            <p className="text-[10px] text-muted-foreground">Supports JPG, PNG, WebP</p>
          </div>
        )}
      </div>
    </BaseNode>
  );
});

ImageUploadNode.displayName = "ImageUploadNode";
