import type { ReactNode } from "react";
import { RootLayout } from "@/components/RootLayout";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <RootLayout>{children}</RootLayout>;
}
