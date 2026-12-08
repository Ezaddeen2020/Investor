"use client";

import { Note } from "@/components/ui/Primitives";
import { useProject } from "@/store/ProjectStore";

/** يخفي محتوى تجريبياً خاصاً بالمقهى عند اختيار مشروع آخر */
export function CafeOnly({ what, children }: { what: string; children: React.ReactNode }) {
  const { project } = useProject();
  if (project.id === "cafe") return children;
  return <Note>{what} لمشروع {project.name} لم تُضف بعد. التكاليف في اللوحة الجانبية وسلة التكاليف محسوبة لمشروعك.</Note>;
}
