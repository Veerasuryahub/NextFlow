import { memo, useEffect, useRef } from "react";
import { BaseNode } from "./BaseNode";
import { Image as LucideImage } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
// @ts-ignore
import * as LR from "@uploadcare/blocks";
LR.registerBlocks(LR);

export const UploadImageNode = memo(({ id, data, selected }: any) => {
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);
  const uploaderRef = useRef<any>(null);

  useEffect(() => {
    const handleUpload = (e: any) => {
      if (e.detail?.data?.length > 0) {
        const file = e.detail.data[0];
        updateNodeData(id, { 
          imageUrl: file.cdnUrl,
          fileName: file.name,
          mimeType: file.mimeType
        });
      }
    };
    
    // Add event listener to the uploader element
    window.addEventListener('LR_DATA_OUTPUT', handleUpload);
    return () => {
      window.removeEventListener('LR_DATA_OUTPUT', handleUpload);
    };
  }, [id, updateNodeData]);

  return (
    <BaseNode
      id={id}
      data={{ label: "Upload Image", description: "Upload to Cloud", ...data }}
      selected={selected}
      icon={LucideImage}
      iconBgColor="bg-emerald-500/10 text-emerald-500"
      hasInputs={false}
      hasOutputs={true}
    >
      <div className="space-y-4 text-center">
        {data.imageUrl ? (
          <div className="relative rounded-md overflow-hidden bg-muted aspect-video flex items-center justify-center group border">
            <img 
              src={data.imageUrl} 
              alt="Uploaded" 
              className="object-cover w-full h-full"
            />
          </div>
        ) : (
          <div className="h-24 w-full flex items-center justify-center nodrag nopan">
            {/* @ts-ignore */}
            <lr-config
              ctx-name={`uploader-${id}`}
              pubkey="demopublickey"
              multiple={false}
              sourceList="local, url, camera"
              useCloudImageEditor={false}
            />
            {/* @ts-ignore */}
            <lr-file-uploader-regular
              ctx-name={`uploader-${id}`}
              class="my-config"
              css-src="https://cdn.jsdelivr.net/npm/@uploadcare/blocks@0.38.1/web/lr-file-uploader-regular.min.css"
            />
          </div>
        )}
      </div>
    </BaseNode>
  );
});

UploadImageNode.displayName = "UploadImageNode";
