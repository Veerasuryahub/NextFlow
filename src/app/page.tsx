import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="z-10 text-center space-y-8 max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/70">
          Visual workflows for the AI era.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Build, connect, and execute LLM-powered applications with a beautiful drag-and-drop canvas. Inspired by the best.
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-8">
          <Link href="/workflow">
            <Button size="lg" className="h-12 px-8 text-lg rounded-full font-medium">
              Start Building
            </Button>
          </Link>
          <Link href="/sign-in">
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full font-medium">
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
