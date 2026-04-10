"use client";

import React from "react";
import { Type, Sparkles, Image as ImageIcon, Video, Crop, Film } from "lucide-react";

export function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="w-64 border-r border-border bg-card shadow-sm p-4 hidden md:flex flex-col h-full z-10">
      <h2 className="font-semibold text-lg mb-4 text-foreground">Nodes</h2>
      <div className="space-y-2 flex-grow overflow-y-auto pr-2">
        
        <div 
          className="flex items-center gap-2 p-3 border rounded-xl cursor-grab active:cursor-grabbing hover:bg-accent/50 hover:border-primary/50 text-sm font-medium transition-colors"
          onDragStart={(event) => onDragStart(event, "textNode")}
          draggable
        >
          <div className="w-6 h-6 rounded bg-blue-500/10 text-blue-500 flex items-center justify-center">
            <Type className="w-3.5 h-3.5" />
          </div>
          Text Input
        </div>

        <div 
          className="flex items-center gap-2 p-3 border rounded-xl cursor-grab active:cursor-grabbing hover:bg-accent/50 hover:border-primary/50 text-sm font-medium transition-colors"
          onDragStart={(event) => onDragStart(event, "llmNode")}
          draggable
        >
          <div className="w-6 h-6 rounded bg-purple-500/10 text-purple-500 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          Run LLM
        </div>

        <div 
          className="flex items-center gap-2 p-3 border rounded-xl cursor-grab active:cursor-grabbing hover:bg-accent/50 hover:border-primary/50 text-sm font-medium transition-colors"
          onDragStart={(event) => onDragStart(event, "uploadImageNode")}
          draggable
        >
          <div className="w-6 h-6 rounded bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <ImageIcon className="w-3.5 h-3.5" />
          </div>
          Upload Image
        </div>

        <div 
          className="flex items-center gap-2 p-3 border rounded-xl cursor-grab active:cursor-grabbing hover:bg-accent/50 hover:border-primary/50 text-sm font-medium transition-colors"
          onDragStart={(event) => onDragStart(event, "uploadVideoNode")}
          draggable
        >
          <div className="w-6 h-6 rounded bg-orange-500/10 text-orange-500 flex items-center justify-center">
            <Video className="w-3.5 h-3.5" />
          </div>
          Upload Video
        </div>

        <div 
          className="flex items-center gap-2 p-3 border rounded-xl cursor-grab active:cursor-grabbing hover:bg-accent/50 hover:border-primary/50 text-sm font-medium transition-colors"
          onDragStart={(event) => onDragStart(event, "cropImageNode")}
          draggable
        >
          <div className="w-6 h-6 rounded bg-rose-500/10 text-rose-500 flex items-center justify-center">
            <Crop className="w-3.5 h-3.5" />
          </div>
          Crop Image
        </div>

        <div 
          className="flex items-center gap-2 p-3 border rounded-xl cursor-grab active:cursor-grabbing hover:bg-accent/50 hover:border-primary/50 text-sm font-medium transition-colors"
          onDragStart={(event) => onDragStart(event, "extractFrameNode")}
          draggable
        >
          <div className="w-6 h-6 rounded bg-yellow-500/10 text-yellow-500 flex items-center justify-center">
            <Film className="w-3.5 h-3.5" />
          </div>
          Extract Frame
        </div>

      </div>
    </div>
  );
}
