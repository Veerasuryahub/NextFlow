import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import WorkflowCanvas from "@/components/canvas/WorkflowCanvas";
import { Sidebar } from "@/components/layout/Sidebar";

export default async function WorkflowPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  return (
    <div className="flex w-full h-screen overflow-hidden bg-background">
      <Sidebar />
      
      {/* Main Canvas Area */}
      <WorkflowCanvas />
      
      {/* Config Panel potentially here */}
    </div>
  );
}
