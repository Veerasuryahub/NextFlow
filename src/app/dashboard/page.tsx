import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  // Placeholder for fetching workflows from MongoDB
  const workflows: any[] = [];

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      <header className="sticky top-0 z-10 w-full bg-background border-b shadow-sm h-16 flex items-center px-6 justify-between">
        <div className="font-semibold text-lg flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
            <div className="w-3 h-3 bg-background rounded-sm" />
          </div>
          NextFlow
        </div>
        <div className="flex items-center gap-4">
          <Link href="/workflow">
            <Button size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              New Workflow
            </Button>
          </Link>
          <div className="w-8 h-8 rounded-full bg-muted border overflow-hidden">
            <img src={user.imageUrl} alt="Profile" />
          </div>
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Your Workflows</h1>
            <p className="text-muted-foreground mt-1">Manage and monitor your LLM workflows.</p>
          </div>
        </div>

        {workflows.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 px-4 border-2 border-dashed rounded-3xl bg-background text-center">
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No workflows yet</h2>
            <p className="text-muted-foreground max-w-sm mb-6">
              Create your first workflow to start automating with LLMs.
            </p>
            <Link href="/workflow">
              <Button>Create Workflow</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflows.map((wf) => (
              <div key={wf._id} className="bg-background rounded-2xl border p-5 shadow-sm hover:shadow-md transition-shadow group cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-primary/50 to-primary" />
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-lg">{wf.name}</h3>
                  <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 h-10 mb-4">
                  {wf.description || "No description provided."}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${wf.status === 'completed' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {wf.status}
                  </span>
                  <span>{new Date(wf.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
