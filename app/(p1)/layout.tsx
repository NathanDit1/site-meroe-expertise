import type { ReactNode } from "react";
import { Habillage } from "@/components/p1/Habillage";

export default function LayoutProposition1({ children }: { children: ReactNode }) {
  return <Habillage>{children}</Habillage>;
}
