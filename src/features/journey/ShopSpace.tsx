"use client";

import { Card } from "@/components/ui/Card";
import { Counter } from "@/components/ui/Counter";
import { governmentFees } from "@/lib/calc";
import { formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import styles from "./Properties.module.css";

/** مساحة المحل المختار ولوحته الإعلانية، مع الرسوم المبنية عليهما */
export function ShopSpace() {
  const { property, setup, setSetup } = useProject();
  const fees = governmentFees(setup, property.area);
  const amount = (id: string) => fees.find((f) => f.id === id)?.amount ?? 0;

  return (
    <Card className={styles.space}>
      <div>
        <small>مساحة المحل المختار</small>
        <strong>{property.area} م²</strong>
        <small>حي {property.district} · واجهة {property.frontage} م</small>
      </div>
      <div>
        <small>رخصة البلدية (حسب مساحة المحل)</small>
        <strong>{formatSAR(amount("municipal"))}</strong>
        <small>25 ر.س × {property.area} م²</small>
      </div>
      <Counter label="مساحة اللوحة الإعلانية" unit="م²" min={0} max={30} value={setup.signArea} onChange={(signArea) => setSetup({ ...setup, signArea })} />
      <div>
        <small>رسوم اللوحة الإعلانية</small>
        <strong>{formatSAR(amount("sign"))}</strong>
        <small>200 ر.س × {setup.signArea} م²</small>
      </div>
    </Card>
  );
}
