"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChoiceGroup, Switch } from "@/components/ui/Controls";
import { Badge, Note, Table } from "@/components/ui/Primitives";
import { districtStats, properties } from "@/data/properties";
import { formatNumber } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import { CostBox } from "./CostPanel";
import { PropertyMap } from "./PropertyMap";
import { ShopSpace } from "./ShopSpace";
import { Stepper } from "./Stepper";
import shell from "./Shell.module.css";
import styles from "./Properties.module.css";

const layerNames = ["المنافسون", "كثافة السكان", "حركة المرور", "المواقف"];

export function PropertiesStep() {
  const { property, setPropertyId, totals, budget, city } = useProject();
  const [deal, setDeal] = useState("rent");
  const [district, setDistrict] = useState("الكل");
  const [sort, setSort] = useState("best");
  const [layers, setLayers] = useState<Record<string, boolean>>({ المنافسون: true });
  const [favorite, setFavorite] = useState(false);
  const [query, setQuery] = useState("");

  // لا توجد عقارات تملك في البيانات التجريبية
  const list = (deal === "rent" ? properties : [])
    .filter((p) => district === "الكل" || p.district === district)
    .filter((p) => `${p.district} ${p.street}`.includes(query.trim()))
    .sort((a, b) => (sort === "cheap" ? a.annualRent - b.annualRent : sort === "large" ? b.area - a.area : 0));

  const rajhi = districtStats["الراجحي"];
  const olaya = districtStats["العليا"];

  return (
    <div className={`container ${shell.page}`}>
      <Stepper current={4} />
      <header className={styles.head}>
        <div>
          <small>الخطوة 4 من 8 · استكشاف العقارات · {city}</small>
          <h1>استكشف العقارات واختر موقعك</h1>
        </div>
        <div className={styles.filters}>
          <ChoiceGroup label="نوع العرض" hideLabel value={deal} onChange={setDeal} options={[{ value: "rent", label: "إيجار" }, { value: "buy", label: "تملك" }]} />
          <span className={styles.chip}>المساحة: 60 – 120 م²</span>
          <ChoiceGroup label="الحي" hideLabel value={district} onChange={setDistrict} options={["الكل", "الراجحي", "العليا"].map((v) => ({ value: v, label: v }))} />
        </div>
      </header>

      <ShopSpace />

      <div className={styles.layout}>
        <div className={styles.list}>
          <div className={styles.between}>
            <b>{list.length} محلات متاحة</b>
            <label>
              الترتيب:{" "}
              <select className={styles.select} value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="best">الأنسب</option>
                <option value="cheap">الأرخص</option>
                <option value="large">الأكبر مساحة</option>
              </select>
            </label>
          </div>
          {list.length === 0 && <Note>لا توجد عقارات مطابقة في البيانات التجريبية.</Note>}
          {list.map((p) => {
            const selected = p.id === property.id;
            return (
              <Card key={p.id} className={`${styles.listing} ${selected ? styles.selected : ""}`}>
                <div className={styles.shopArt} aria-hidden="true" />
                <div>
                  <p className={styles.between}><b>محل تجاري {p.area} م²</b><Badge>{p.district}</Badge></p>
                  <small>{p.street}</small>
                  <p><strong>{formatNumber(p.annualRent)}</strong> <small>ر.س / سنة</small></p>
                  <small>{formatNumber(p.pricePerMeter)} ر.س/م² · واجهة {p.frontage} م</small>
                  <p className={styles.tags}><Badge>تجاري</Badge><Badge tone="neutral">مواقف</Badge><Badge tone="neutral">تكييف مركزي</Badge></p>
                </div>
                <Button variant={selected ? "primary" : "outline"} className={styles.choose} onClick={() => setPropertyId(p.id)}>
                  {selected ? "✓ الموقع المختار" : "اختر هذا المحل"}
                </Button>
              </Card>
            );
          })}
        </div>

        <div className={styles.mapColumn}>
          <PropertyMap items={list} selectedId={property.id} onSelect={setPropertyId} showCompetitors={!!layers["المنافسون"]} />
          <div className={styles.overlays}>
            <div className={styles.compare}>
              <input
                type="search"
                className={styles.search}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`ابحث عن حي أو شارع في ${city}`}
                aria-label="ابحث عن حي أو شارع"
              />
            <Card>
              <h2>مقارنة سريعة</h2>
              <Table head={["", "الراجحي", "العليا"]}>
                <tr><td>ر.س / م²</td><td>{formatNumber(rajhi.pricePerMeter)}</td><td>{formatNumber(olaya.pricePerMeter)}</td></tr>
                <tr><td>المنافسون</td><td>{rajhi.competitors}</td><td>{olaya.competitors}</td></tr>
                <tr><td>الملاءمة</td><td>{rajhi.fit}%</td><td>{olaya.fit}%</td></tr>
              </Table>
            </Card>
            </div>
            <div className={styles.side}>
            <CostBox amount={totals.government + totals.equipment + totals.rent} budget={budget} delta={`+${formatNumber(totals.rent)} إيجار`} />
            <Card>
              <h2>طبقات الخريطة</h2>
              {layerNames.map((name) => (
                <p key={name} className={styles.between}>
                  {name}
                  <Switch label={name} checked={!!layers[name]} onChange={(v) => setLayers({ ...layers, [name]: v })} />
                </p>
              ))}
            </Card>
            </div>
          </div>
          <Card className={styles.selectedBar}>
            <div>
              <small>حي {property.district} · {property.street}</small>
              <p><b>محل تجاري {property.area} م²</b></p>
              <small>
                {formatNumber(property.annualRent)} ر.س سنوياً · {formatNumber(Math.round(property.annualRent / 12))} ر.س/شهر · {formatNumber(property.pricePerMeter)} ر.س/م²
              </small>
            </div>
            <Button variant="outline" aria-label="حفظ الموقع" aria-pressed={favorite} onClick={() => setFavorite(!favorite)}>
              {favorite ? "♥" : "♡"}
            </Button>
            <ButtonLink href="/journey/properties/costs">احسب تكاليف العقار ←</ButtonLink>
          </Card>
        </div>
      </div>
    </div>
  );
}
