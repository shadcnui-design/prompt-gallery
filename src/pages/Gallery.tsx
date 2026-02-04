import { Link } from "react-router-dom";
import { registry } from "@/registry";
import { ArrowRight, Layout } from "lucide-react";

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Template Gallery</h1>
          <p className="text-muted-foreground text-lg">
            A collection of standalone Shadcn templates. Click one to view it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {registry.map((template) => (
            <Link
              key={template.slug}
              to={`/${template.slug}`}
              className="group relative block p-6 bg-card border rounded-xl hover:shadow-lg transition-all duration-200 hover:border-primary/50"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Layout size={20} />
                  </div>
                  <h3 className="font-semibold text-xl group-hover:text-primary transition-colors">
                    {template.name}
                  </h3>
                  {template.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                        {template.description}
                    </p>
                  )}
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
