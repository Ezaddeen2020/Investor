"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { currentUser } from "@/data/project";
import { projects, type ProjectTemplate } from "@/data/projects";
import { useProject } from "@/store/ProjectStore";
import styles from "./ProjectPicker.module.css";

/** صفحة اختيار فقط: التكاليف والمعدات تظهر داخل خطوات الرحلة */
export function ProjectPicker() {
  const { project, setProjectId } = useProject();
  const router = useRouter();

  const choose = (id: ProjectTemplate["id"]) => {
    setProjectId(id);
    router.push("/journey/discover");
  };

  return (
    <div className={`container ${styles.page}`}>
      <header>
        <p className={styles.muted}>مرحباً {currentUser.name}</p>
        <h1>اختر مشروعك الاستثماري</h1>
        <p className={styles.muted}>اختر المشروع المناسب لك، ثم تعرّف على إجراءاته وتكاليفه خطوة بخطوة.</p>
      </header>

      <div className={styles.projects}>
        {projects.map((item) => {
          const selected = item.id === project.id;
          return (
            <Card key={item.id} className={`${styles.project} ${selected ? styles.selected : ""}`}>
              <span className={styles.icon}><Icon name={item.icon} size={40} /></span>
              <h2>{item.name}</h2>
              <p className={styles.muted}>{item.description}</p>
              <Button variant={selected ? "primary" : "outline"} aria-pressed={selected} onClick={() => choose(item.id)}>
                {selected ? "✓ المشروع المختار · متابعة" : "اختر هذا المشروع"}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
