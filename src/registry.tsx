import * as React from "react";

// Define the Template type
export type Template = {
  slug: string;
  name: string;
  component: React.ComponentType;
  description?: string;
};

// Import your templates here.
// For now, we'll create a placeholder since we have no real templates yet.
import HelloWorld from "@/templates/HelloWorld";

export const registry: Template[] = [
  {
    slug: "hello-world",
    name: "Hello World",
    component: HelloWorld,
    description: "A simple hello world template to verify the setup.",
  },
];
