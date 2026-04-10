"use client";

import { useCallback, useRef } from "react";
import { useWorkflowStore } from "@/store/workflowStore";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Panel,
  ConnectionMode,
  ReactFlowProvider,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Button } from "../ui/button";

import { TextNode } from "./nodes/TextNode";
import { LLMNode } from "./nodes/LLMNode";
import { UploadImageNode } from "./nodes/UploadImageNode";
import { UploadVideoNode } from "./nodes/UploadVideoNode";
import { CropImageNode } from "./nodes/CropImageNode";
import { ExtractFrameNode } from "./nodes/ExtractFrameNode";

const nodeTypes = {
  textNode: TextNode,
  llmNode: LLMNode,
  uploadImageNode: UploadImageNode,
  uploadVideoNode: UploadVideoNode,
  cropImageNode: CropImageNode,
  extractFrameNode: ExtractFrameNode,
};

function CanvasContent() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, setNodes } = useWorkflowStore();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData("application/reactflow");
      if (typeof type === "undefined" || !type) {
        return;
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { label: type.replace("Node", "") },
      };

      setNodes([...nodes, newNode]);
    },
    [nodes, setNodes, screenToFlowPosition]
  );

  const saveWorkflow = async () => {
    try {
      const response = await fetch("/api/workflows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "My Workflow",
          description: "Saved from canvas",
          nodes,
          edges,
          status: "draft"
        })
      });
      if (response.ok) {
        alert("Workflow saved!");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const runWorkflow = async () => {
    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nodes,
          edges
        })
      });
      const data = await response.json();
      
      if (data.results) {
        // Update nodes with results
        // In a real app we'd display output clearly. Let's just alert for now or update a specific node.
        console.log("Execution results:", data.results);
        alert("Execution complete! Check console for results.");
      } else if (data.error) {
        alert(`Error: ${data.error}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="w-full h-full flex-1" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        onDragOver={onDragOver}
        onDrop={onDrop}
        fitView
      >
        <Background gap={16} size={1} />
        <Controls />
        <MiniMap zoomable pannable className="bg-card" />
        <Panel position="top-right" className="flex gap-2 bg-background/80 p-2 rounded-xl backdrop-blur-sm border shadow-sm">
          <Button variant="secondary" size="sm" onClick={saveWorkflow}>Save</Button>
          <Button size="sm" onClick={runWorkflow} className="gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Run Workflow
          </Button>
        </Panel>
      </ReactFlow>
    </div>
  );
}

export default function WorkflowCanvas() {
  return (
    <ReactFlowProvider>
      <CanvasContent />
    </ReactFlowProvider>
  );
}
