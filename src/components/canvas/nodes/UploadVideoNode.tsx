import { memo, useEffect } from "react";
import { BaseNode } from "./BaseNode";
import { Film } from "lucide-react";
import { useWorkflowStore } from "@/store/workflowStore";
// @ts-ignore
import * as LR from "@uploadcare/blocks";

export const UploadVideoNode = memo(({ id, data, selected }: any) => {
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);

  useEffect(() => {
    const handleUpload = (e: any) => {
      if (e.detail?.data?.length > 0) {
        const file = e.detail.data[0];
        updateNodeData(id, { 
          videoUrl: file.cdnUrl,
          fileName: file.name,
          mimeType: file.mimeType
        });
      }
    };
    
    window.addEventListener('LR_DATA_OUTPUT', handleUpload);
    return () => {
      window.removeEventListener('LR_DATA_OUTPUT', handleUpload);
    };
  }, [id, updateNodeData]);

  return (
    <BaseNode
      id={id}
      data={{ label: "Upload Video", description: "Upload Video File", ...data }}
      selected={selected}
      icon={Film}
      iconBgColor="bg-orange-500/10 text-orange-500"
      hasInputs={false}
      hasOutputs={true}
    >
      <div className="space-y-4 text-center">
        {data.videoUrl ? (
          <div className="relative rounded-md overflow-hidden bg-muted aspect-video flex items-center justify-center border">
            <video 
              src={data.videoUrl} 
              controls
              className="object-cover w-full h-full"
            />
          </div>
        ) : (
          <div className="h-24 w-full flex items-center justify-center nodrag nopan">
            {/* @ts-ignore */}
            <lr-config
              ctx-name={`video-uploader-${id}`}
              pubkey="demopublickey"
              multiple={false}
              sourceList="local"
              accept="video/*"
            />
            {/* @ts-ignore */}
            <lr-file-uploader-regular
              ctx-name={`video-uploader-${id}`}
              class="my-config"
              css-src="https://cdn.jsdelivr.net/npm/@uploadcare/blocks@0.38.1/web/lr-file-uploader-regular.min.css"
            />
          </div>
        )}
      </div>
    </BaseNode>
  );
});

UploadVideoNode.displayName = "UploadVideoNode";
