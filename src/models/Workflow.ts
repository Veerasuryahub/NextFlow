import mongoose, { Document, Model } from "mongoose";

export interface IWorkflow extends Document {
  userId: string;
  name: string;
  description: string;
  nodes: any[];
  edges: any[];
  status: 'draft' | 'running' | 'completed' | 'error';
  createdAt: Date;
  updatedAt: Date;
}

const WorkflowSchema = new mongoose.Schema<IWorkflow>(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true, default: "Untitled Workflow" },
    description: { type: String, default: "" },
    nodes: { type: [Object], default: [] },
    edges: { type: [Object], default: [] },
    status: { 
      type: String, 
      enum: ['draft', 'running', 'completed', 'error'],
      default: 'draft'
    },
  },
  { timestamps: true }
);

export const Workflow: Model<IWorkflow> = mongoose.models.Workflow || mongoose.model<IWorkflow>("Workflow", WorkflowSchema);
