# NextFlow - LLM Workflow Builder

NextFlow is a powerful, visual, node-based workflow builder that allows users to create automated AI pipelines. Built on a modern Next.js 14 stack, it leverages React Flow for its robust node editing canvas and integrates with the newest Gemini LLM API to easily execute AI generation dynamically based on inputs.

## Features
- **Visual Canvas:** Drag and drop Nodes onto a canvas to construct customized pipelines using `@xyflow/react`.
- **Node Variety:** Contains fully functional Image, Video, Text, and LLM specific Nodes.
- **AI Integration:** Implements state-of-the-art Google Gemini text and multimodal input processing across nodes to act upon text/image parameters dynamically.
- **Robust State Management:** Clean separation of concerns powered by `zustand` to manage complex edge / node associations smoothly.
- **File Uploads Supported by Uploadcare:** Drop image or video files directly to run image workflows.
- **Cloud Database:** Backed by MongoDB (Mongoose) storing workflow configurations tied seamlessly to Clerk authentication profiles.

## Setup Instructions

### Pre-requisites
- **Node.js**: v18+
- **MongoDB**: Get a free tier connection string via MongoDB Atlas.
- **Clerk Auth**: Get an API key for authentication via clerk.com.
- **Gemini API**: Get an API Key via Google AI Studio.

### Getting Started

1. Clone or download the repository.
2. Install all node dependencies:
```bash
npm install
```
3. Set your environment variables (see `.env.example`). You must set all listed keys for full functionality in `.env.local`:
```bash
cp .env.example .env.local
```
4. Start the application locally:
```bash
npm run dev
```

### Deployment (Vercel)
This app is ready to deploy on Vercel out of the box. Assuming you push it to a repository:
1. Import the repository into your Vercel Dashboard.
2. Under "Environment Variables", copy all your keys from `.env.local`.
3. Hit Deploy! Vercel will auto-configure built-in Next.js optimizations.

## Node Implementations Details
- **Text Node**: Static text provider for workflows.
- **Extract Frame Node**: Can extract particular seconds off from video files.
- **Crop Image Node**: Provides parameter endpoints (Width, Height).
- **Run LLM Node**: Communicates directly through Next.js server actions / API endpoints to fetch inference outputs. Evaluates execution paths in the correct node DAG order internally.
- **Image/Video Upload Nodes**: Connects automatically to external reliable CDNs.

## Directory Structure
- `/src/components/canvas` - Contains the primary React Flow component hierarchy along with Node definitions.
- `/src/app/api` - RESTful API routes powering execution orchestration and Mongo insertions.
- `/src/store` - Contains the `workflowStore.ts` bridging `zustand` across `page.tsx` states.
- `/src/models` - Standardized `Mongoose` document templates mapping out Schema designs. 
