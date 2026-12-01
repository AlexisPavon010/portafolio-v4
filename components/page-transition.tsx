import { ViewTransition } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="rise" exit="fade" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
