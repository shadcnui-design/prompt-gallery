import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function HelloWorld() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground space-y-4">
      <h1 className="text-4xl font-bold tracking-tight">Hello World</h1>
      <p className="text-muted-foreground text-lg">
        This is a standalone template.
      </p>
      <div className="flex gap-4">
          <Button>Primary Button</Button>
          <Button variant="outline">Outline Button</Button>
      </div>
      <div className={cn("p-4 border rounded shadow", "bg-card text-card-foreground")}>
          Using <code>cn()</code> from <code>@/lib/utils</code> works!
      </div>
    </div>
  )
}
