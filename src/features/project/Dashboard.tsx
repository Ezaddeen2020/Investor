"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Badge, CardTitle, Donut, Note, Stat } from "@/components/ui/Primitives";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { alerts, savedLocations, weeklyTasks } from "@/data/dashboard";
import { currentUser } from "@/data/project";
import { formatNumber, formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import styles from "./Dashboard.module.css";

export function Dashboard() {
  const { activity, city, budget, totals, costItems } = useProject();
  const [tasks, setTasks] = useState(weeklyTasks);
  const spent = totals.equipment + totals.rent + totals.property;
  const percent = Math.round((spent / budget) * 100);

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.head}>
        <div>
          <p>مرحباً بعودتك، {currentUser.name}</p>
          <h1>اختيار المشروع · {activity.nameAr} في {city}</h1>
        </div>
        <div className={styles.buttons}>
          <ButtonLink href="/journey/discover" variant="outline">+ مشروع جديد</ButtonLink>
          <ButtonLink href="/journey/market">أكمل من حيث توقفت</ButtonLink>
        </div>
      </header>

      <div className={styles.top}>
        <div className={styles.action}>
          <Donut size={110} segments={[{ value: 3, color: "var(--gold-light)" }, { value: 5, color: "#3d5a6f" }]}>
            <strong>3/8</strong>
            <span>خطوات منجزة</span>
          </Donut>
          <div>
            <small>الإجراء الأهم الآن</small>
            <h2>أكمل دراسة السوق لموقع الراجحي</h2>
            <p>اخترت محلاً 80 م². بقي أن تراجع المنافسين وتتأكد من ملاءمة الموقع قبل توقيع العقد.</p>
          </div>
        </div>
        <Card>
          <small className={styles.muted}>التكلفة التراكمية</small>
          <p className={styles.amount}>{formatNumber(spent)} <small>ر.س</small></p>
          <ProgressBar label="من الميزانية" value={percent} />
          <small className={styles.muted}>{percent}% من ميزانيتك {formatSAR(budget)}</small>
        </Card>
      </div>

      <div className={styles.stats}>
        <Stat label="معدات مختارة" value={`${costItems.filter((i) => i.category === "equipment").length} أصناف`} />
        <Stat label="مواقع محفوظة" value="2 محل" />
        <Stat label="تنبيهات جديدة" value={alerts.length} color="var(--danger)" />
        <Stat label="تقدير الافتتاح" value="20 فبراير 2027" />
        <Stat label="جاهزية المشروع" value="64%" color="var(--blue)" />
      </div>

      <div className={styles.columns}>
        <div className={styles.column}>
          <Card>
            <CardTitle title="تنبيهاتك" />
            <ul>
              {alerts.map((a) => (
                <li key={a.title} className={styles.row}>
                  <span className={styles.icon}><Icon name={a.icon} /></span>
                  <span><b>{a.title}</b><small>{a.detail}</small></span>
                  <small>{a.when}</small>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <CardTitle title="مواقعك المحفوظة" />
            <div className={styles.locations}>
              {savedLocations.map((l) => (
                <div key={l.name} className={l.status === "المختار" ? styles.chosen : undefined}>
                  <p><b>{l.name}</b> <Badge tone={l.status === "المختار" ? "info" : "neutral"}>{l.status}</Badge></p>
                  <small>{formatSAR(l.rent)} / سنة</small>
                  <small>ملاءمة {l.fit}%</small>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div className={styles.column}>
          <Card>
            <CardTitle title="مهام هذا الأسبوع" />
            <ul>
              {tasks.map((task, index) => (
                <li key={task.title} className={styles.task}>
                  <label>
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => setTasks(tasks.map((t, i) => (i === index ? { ...t, done: !t.done } : t)))}
                    />
                    <span className={task.done ? styles.done : undefined}>{task.title}</span>
                  </label>
                  <small>{task.when}</small>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <CardTitle title="مستثمرون مثلك" />
            <p className={styles.muted}>متوسط رأس المال لقهوة مختصة في تبوك <b>198,000 ر.س</b>، ومشروعك أعلى منه 7% بسبب التجهيز.</p>
            <Note><b>توفير:</b> خفّض 9,800 ر.س بحزمة المعدات والدفع النصف سنوي للإيجار.</Note>
          </Card>
        </div>
      </div>
    </div>
  );
}
