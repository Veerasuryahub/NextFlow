import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// This is a naive execution engine. In production, this would be a Trigger.dev job 
// or an asynchronous worker process with SSE streaming responses.
export async function POST(req: NextRequest) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { nodes, edges } = await req.json();

    if (!nodes || !edges) {
      return NextResponse.json({ error: "Nodes and edges are required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "GEMINI_API_KEY not configured" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    // Map over graph to find execution order.
    // For MVP: Find LLM nodes, find attached input nodes, run them.
    const llmNodes = nodes.filter((n: any) => n.type === "llmNode");
    
    const results: Record<string, string> = {};

    for (const llmNode of llmNodes) {
      // Find incoming edges to this LLM node
      const incomingEdges = edges.filter((e: any) => e.target === llmNode.id);
      
      // Get the source nodes for those edges
      const inputNodes = incomingEdges.map((edge: any) => 
        nodes.find((n: any) => n.id === edge.source)
      ).filter(Boolean);

      // Build the prompt from connected text inputs and image nodes
      let combinedPrompt = "";
      
      for (const input of inputNodes) {
        if (input.type === "textNode" && input.data.text) {
          combinedPrompt += `\n${input.data.text}`;
        }
        if (input.type === "imageUploadNode" && input.data.imageUrl) {
          // In a real implementation we would fetch the image and pass it as history/part
          // Here we just pass the URL
          combinedPrompt += `\n[Image Provided: ${input.data.imageUrl}]`;
        }
      }

      const model = genAI.getGenerativeModel({
        model: llmNode.data.model || "gemini-1.5-flash",
        systemInstruction: llmNode.data.systemPrompt,
      });

      if (!combinedPrompt.trim()) {
        continue; // Skip if no inputs connected or empty
      }

      console.log(`Executing LLM Node ${llmNode.id} with prompt:`, combinedPrompt);
      const result = await model.generateContent(combinedPrompt);
      const response = await result.response;
      
      results[llmNode.id] = response.text();
    }

    return NextResponse.json({ results });
  } catch (error: any) {
    console.error("Execution Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
