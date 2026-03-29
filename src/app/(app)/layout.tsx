import type { ReactNode } from "react";
import { BottomNav } from "@/components/app/bottom-nav";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 right-6 h-56 w-56 rounded-full bg-secondary/15 blur-3xl" />
      </div>
      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-24 pt-6">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
