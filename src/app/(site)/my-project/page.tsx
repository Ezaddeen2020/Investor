import type { Metadata } from "next";
import { ProjectPicker } from "@/features/project/ProjectPicker";

export const metadata: Metadata = { title: "اختيار المشروع" };

export default function MyProjectPage() {
  return <ProjectPicker />;
}
