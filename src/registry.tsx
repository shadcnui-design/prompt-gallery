import * as React from "react";
import OnboardingStep1PageShadcn from "@/templates/onboarding/OnboardingStep1PageShadcn";
import OnboardingStep2PageShadcn from "@/templates/onboarding/OnboardingStep2PageShadcn";
import OnboardingStep3PageShadcn from "@/templates/onboarding/OnboardingStep3PageShadcn";
import TasksEmptyPageShadcn from "@/templates/dashboard-01/TasksEmptyPageShadcn";

export type Template = {
  slug: string;
  name: string;
  component: React.ComponentType;
  description?: string;
};

export const registry: Template[] = [
  {
    slug: "onboarding-step-1",
    name: "Onboarding Step 1",
    component: OnboardingStep1PageShadcn,
    description: "Onboarding Step 1",
  },
  {
    slug: "onboarding-step-2",
    name: "Onboarding Step 2",
    component: OnboardingStep2PageShadcn,
    description: "Onboarding Step 2",
  },
  {
    slug: "onboarding-step-3",
    name: "Onboarding Step 3",
    component: OnboardingStep3PageShadcn,
    description: "Onboarding Step 3",
  },
  {
    slug: "dashboard-01-tasks-empty",
    name: "Dashboard 01 Tasks Empty",
    component: TasksEmptyPageShadcn,
    description: "Dashboard 01 Tasks Empty",
  },
];
