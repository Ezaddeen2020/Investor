"use client";

import { useState } from "react";
import Link from "next/link";
import { districtStats } from "@/data/properties";
import { useProject } from "@/store/ProjectStore";
import { ConfidenceSplit, CostPanel, NextActions, Rows } from "./CostPanel";
import { JourneyShell } from "./JourneyShell";
import styles from "./MarketStep.module.css";

type ProjectKind = "cafe" | "restaurant" | "salon";
type MarkerKind = "similar" | "related";

type SampleCompetitor = {
  id: string;
  name: string;
  category: string;
  kind: MarkerKind;
  distance: number;
  rating?: number;
  x: number;
  y: number;
};

type MarketProfile = {
  activity: string;
  competition: string;
  footfall: string;
  kindLabels: Record<MarkerKind, string>;
  competitors: SampleCompetitor[];
  morningTraffic: number[];
  eveningTraffic: number[];
  activeDays: string;
  opportunities: { title: string; detail: string }[];
  recommendation: string;
};

const marketProfiles: Record<ProjectKind, MarketProfile> = {
  cafe: {
    activity: "المقاهي والمشروبات",
    competition: "متوسطة",
    footfall: "نشاط مسائي",
    kindLabels: { similar: "مقاهٍ", related: "مخابز ومطاعم" },
    competitors: [
      { id: "cafe-1", name: "نموذج مقهى 1", category: "مقهى مختص", kind: "similar", distance: 250, rating: 4.2, x: 23, y: 29 },
      { id: "cafe-2", name: "نموذج مخبز 2", category: "مخبز", kind: "related", distance: 390, rating: 4.0, x: 69, y: 25 },
      { id: "cafe-3", name: "نموذج مقهى 3", category: "مقهى عام", kind: "similar", distance: 520, rating: 4.4, x: 77, y: 69 },
      { id: "cafe-4", name: "نموذج مطعم 4", category: "مطعم", kind: "related", distance: 640, rating: 3.9, x: 28, y: 76 },
    ],
    morningTraffic: [36, 58, 76, 62, 45],
    eveningTraffic: [30, 48, 69, 92, 75],
    activeDays: "مثال تجريبي: نهاية الأسبوع",
    opportunities: [
      { title: "خدمة الطلب السريع", detail: "فرضية لرفع ملاءمة الخدمة للطلبات الخارجية." },
      { title: "خيارات غير القهوة", detail: "اختبر تنوع المشروبات قبل اعتماد القائمة." },
      { title: "ساعات تشغيل مرنة", detail: "قارن الطلب الصباحي والمسائي ميدانياً." },
    ],
    recommendation: "قد يناسب الموقع نشاط المقاهي إذا دعمت الزيارة الميدانية مؤشرات الطلب وساعات الذروة.",
  },
  restaurant: {
    activity: "المطاعم والوجبات",
    competition: "متوسطة إلى مرتفعة",
    footfall: "نشاط وقت الوجبات",
    kindLabels: { similar: "مطاعم", related: "مقاهٍ ومخابز" },
    competitors: [
      { id: "restaurant-1", name: "نموذج مطعم 1", category: "مطعم عائلي", kind: "similar", distance: 280, rating: 4.1, x: 22, y: 30 },
      { id: "restaurant-2", name: "نموذج مقهى 2", category: "مقهى", kind: "related", distance: 410, rating: 4.3, x: 71, y: 25 },
      { id: "restaurant-3", name: "نموذج وجبات 3", category: "وجبات سريعة", kind: "similar", distance: 560, rating: 3.8, x: 78, y: 70 },
      { id: "restaurant-4", name: "نموذج مخبز 4", category: "مخبز", kind: "related", distance: 720, rating: 4.0, x: 28, y: 76 },
    ],
    morningTraffic: [32, 54, 72, 64, 42],
    eveningTraffic: [40, 61, 82, 91, 67],
    activeDays: "مثال تجريبي: الخميس والجمعة",
    opportunities: [
      { title: "قائمة غداء مختصرة", detail: "اختبر سرعة الخدمة وتنوع الوجبات وقت الظهيرة." },
      { title: "خيارات عائلية", detail: "تحقق من ملاءمة الجلسات ومتطلبات العائلات." },
      { title: "الطلب والاستلام", detail: "قيّم جدوى مسار استلام منفصل للطلبات." },
    ],
    recommendation: "قد يناسب الموقع نشاط المطاعم إذا دعمت الزيارة الميدانية تقديرات الطلب وتكاليف التشغيل.",
  },
  salon: {
    activity: "صالونات الحلاقة والعناية",
    competition: "متوسطة",
    footfall: "نشاط بعد الظهر",
    kindLabels: { similar: "صالونات حلاقة", related: "خدمات عناية" },
    competitors: [
      { id: "salon-1", name: "نموذج صالون 1", category: "حلاقة رجالية", kind: "similar", distance: 220, rating: 4.4, x: 24, y: 28 },
      { id: "salon-2", name: "نموذج عناية 2", category: "عناية شخصية", kind: "related", distance: 370, rating: 4.0, x: 70, y: 27 },
      { id: "salon-3", name: "نموذج صالون 3", category: "حلاقة رجالية", kind: "similar", distance: 490, rating: 3.9, x: 77, y: 71 },
      { id: "salon-4", name: "نموذج عناية 4", category: "خدمات عناية", kind: "related", distance: 660, rating: 4.2, x: 29, y: 76 },
    ],
    morningTraffic: [24, 42, 57, 68, 51],
    eveningTraffic: [35, 54, 78, 94, 72],
    activeDays: "مثال تجريبي: نهاية الأسبوع",
    opportunities: [
      { title: "الحجز المسبق", detail: "اختبر جدوى المواعيد لتقليل فترات الانتظار." },
      { title: "خدمات سريعة", detail: "تحقق من الطلب على الخدمات القصيرة والمتكررة." },
      { title: "ساعات المساء", detail: "قارن تفضيلات المواعيد بعد ساعات العمل." },
    ],
    recommendation: "قد يناسب الموقع نشاط الصالون إذا أكدت الزيارة الميدانية نمط الحركة وملاءمة الإيجار.",
  },
};

const trafficLabels = ["6 ص", "10 ص", "2 م", "6 م", "10 م"];

function linePath(values: number[]) {
  return values
    .map((value, index) => {
      const x = 36 + index * 116;
      const y = 172 - value * 1.35;
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
}

function areaPath(values: number[]) {
  return `${linePath(values)} L ${36 + (values.length - 1) * 116} 180 L 36 180 Z`;
}

export function MarketStep() {
  const { project, property, totals, budget } = useProject();
  const profile = marketProfiles[project.id];
  const fitScore = districtStats[property.district].fit;
  const confirmed = totals.government + totals.equipment + totals.rent;
  const cumulative = confirmed + totals.property;
  const [zoom, setZoom] = useState(1);
  const [visibleKinds, setVisibleKinds] = useState<MarkerKind[]>(["similar", "related"]);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  const selectedMarker = profile.competitors.find((marker) => marker.id === selectedMarkerId);
  const visibleCompetitors = profile.competitors.filter((marker) => visibleKinds.includes(marker.kind));

  const toggleKind = (kind: MarkerKind) => {
    setVisibleKinds((current) =>
      current.includes(kind) ? current.filter((item) => item !== kind) : [...current, kind],
    );
  };

  const aside = (
    <CostPanel amount={cumulative} budget={budget}>
      <ConfidenceSplit confirmed={confirmed} total={cumulative} />
      <Rows items={[
        { label: "الرسوم الحكومية", value: totals.government },
        { label: "المعدات", value: totals.equipment },
        { label: "الإيجار السنوي", value: totals.rent },
        { label: "تكاليف العقار", value: totals.property },
      ]} />
      <p className={styles.costNote}><b>ملاحظة:</b> هذه الخطوة تحليلية ولا تضيف تكلفة.</p>
      <NextActions next="/journey/budget" label="التالي: الميزانية والجدوى" cart="عرض سلة التكاليف" />
    </CostPanel>
  );

  return (
    <JourneyShell step={5} title="دراسة السوق والمنافسين" subtitle="استكشف مؤشرات المنطقة قبل اتخاذ قرارك" aside={aside}>
      <div className={styles.dashboard} dir="rtl">
        <div className={styles.contextBar}>
          <div className={styles.location}>
            <span className={styles.locationIcon} aria-hidden="true">⌖</span>
            <span>الموقع المرشح: محل {property.area} م² · حي {property.district}</span>
            <span className={styles.sampleBadge}>بيانات تجريبية</span>
          </div>
          <Link href="/journey/properties" className={styles.changeLocation}>تغيير الموقع ←</Link>
        </div>

        <div className={styles.overviewGrid}>
          <section className={styles.mapCard} aria-labelledby="market-map-heading">
            <div className={styles.cardHeading}>
              <div>
                <h2 id="market-map-heading">الخريطة الاسترشادية</h2>
                <p>نطاق توضيحي حول الموقع المرشح</p>
              </div>
              <span className={styles.demoTag}>محاكاة تجريبية</span>
            </div>

            <div className={styles.mapViewport}>
              <div className={styles.mapCanvas} style={{ transform: `scale(${zoom})` }}>
                <svg className={styles.mapDrawing} viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <defs>
                    <pattern id="market-blocks" width="82" height="70" patternUnits="userSpaceOnUse">
                      <rect width="82" height="70" fill="#e8efe9" />
                      <rect x="7" y="8" width="29" height="23" rx="4" fill="#d2dfd5" />
                      <rect x="43" y="8" width="31" height="23" rx="4" fill="#d9e5db" />
                      <rect x="8" y="39" width="25" height="22" rx="4" fill="#dbe6dd" />
                      <rect x="40" y="39" width="34" height="22" rx="4" fill="#cfddd2" />
                    </pattern>
                  </defs>
                  <rect width="1000" height="560" fill="url(#market-blocks)" />
                  <path d="M-50 150 C180 180 260 40 480 85 S780 235 1050 105" fill="none" stroke="#c5d0ca" strokeWidth="58" />
                  <path d="M-50 150 C180 180 260 40 480 85 S780 235 1050 105" fill="none" stroke="#f8faf8" strokeWidth="43" />
                  <path d="M110 -30 C180 160 325 215 420 300 S580 455 680 600" fill="none" stroke="#c5d0ca" strokeWidth="50" />
                  <path d="M110 -30 C180 160 325 215 420 300 S580 455 680 600" fill="none" stroke="#fbfcfb" strokeWidth="36" />
                  <path d="M-30 390 C200 330 360 385 570 335 S850 300 1040 390" fill="none" stroke="#c5d0ca" strokeWidth="44" />
                  <path d="M-30 390 C200 330 360 385 570 335 S850 300 1040 390" fill="none" stroke="#fbfcfb" strokeWidth="31" />
                  <path d="M810 -40 C760 145 850 250 790 390 S800 490 920 610" fill="none" stroke="#d0dad4" strokeWidth="35" />
                  <path d="M810 -40 C760 145 850 250 790 390 S800 490 920 610" fill="none" stroke="#fbfcfb" strokeWidth="25" />
                  <path d="M50 270 L230 260 M510 205 L710 220 M315 485 L520 450 M600 30 L620 150" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
                </svg>

                <div
                  className={styles.studyRadius}
                  style={{ left: `${property.pin.x}%`, top: `${property.pin.y}%` }}
                  aria-hidden="true"
                />
                <div
                  className={styles.siteMarker}
                  style={{ left: `${property.pin.x}%`, top: `${property.pin.y}%` }}
                  role="img"
                  aria-label="الموقع المرشح، موضع توضيحي تجريبي"
                >
                  <span>م</span>
                </div>

                {visibleCompetitors.map((marker, index) => (
                  <button
                    key={marker.id}
                    type="button"
                    className={`${styles.mapMarker} ${marker.kind === "similar" ? styles.similarMarker : styles.relatedMarker} ${selectedMarkerId === marker.id ? styles.markerSelected : ""}`}
                    style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                    onClick={() => setSelectedMarkerId((current) => current === marker.id ? null : marker.id)}
                    aria-label={`${marker.name}، ${marker.category}، على بعد ${marker.distance} متر، بيانات تجريبية`}
                    aria-pressed={selectedMarkerId === marker.id}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <div className={styles.mapLegend} aria-label="مرشحات الخريطة">
                <button
                  type="button"
                  className={styles.legendButton}
                  aria-pressed={visibleKinds.includes("similar")}
                  onClick={() => toggleKind("similar")}
                >
                  <span className={styles.legendDot} /> {profile.kindLabels.similar}
                </button>
                <button
                  type="button"
                  className={styles.legendButton}
                  aria-pressed={visibleKinds.includes("related")}
                  onClick={() => toggleKind("related")}
                >
                  <span className={`${styles.legendDot} ${styles.relatedDot}`} /> {profile.kindLabels.related}
                </button>
                <span className={styles.legendSite}><span className={styles.siteDot} /> الموقع المرشح</span>
              </div>

              <div className={styles.mapControls} aria-label="أدوات تكبير الخريطة">
                <button type="button" onClick={() => setZoom((current) => Math.min(1.7, Number((current + 0.15).toFixed(2))))} aria-label="تكبير الخريطة">+</button>
                <button type="button" onClick={() => setZoom((current) => Math.max(1, Number((current - 0.15).toFixed(2))))} aria-label="تصغير الخريطة">−</button>
                <button type="button" onClick={() => setZoom(1)} aria-label="إعادة ضبط الخريطة">↺</button>
              </div>

              {selectedMarker && (
                <div className={styles.markerPopup} role="status">
                  <button type="button" className={styles.closePopup} onClick={() => setSelectedMarkerId(null)} aria-label="إغلاق تفاصيل المنافس">×</button>
                  <strong>{selectedMarker.name}</strong>
                  <span>{selectedMarker.category} · {selectedMarker.distance} م</span>
                  <small>مثال افتراضي، وليس موقعاً حقيقياً</small>
                </div>
              )}

              <span className={styles.mapDisclaimer}>رسم تخطيطي غير جغرافي · البيانات تجريبية</span>
            </div>
          </section>

          <section className={styles.summaryCard} aria-labelledby="market-summary-heading">
            <div className={styles.cardHeading}>
              <div>
                <h2 id="market-summary-heading">ملخص نتائج الدراسة</h2>
                <p>{profile.activity}</p>
              </div>
              <span className={styles.summaryIcon} aria-hidden="true">▤</span>
            </div>

            <div className={styles.recommendationCallout}>
              <span className={styles.calloutCheck} aria-hidden="true">✓</span>
              <div>
                <strong>قراءة استرشادية</strong>
                <p>المؤشرات أدناه افتراضية ولا تمثل مسحاً ميدانياً.</p>
              </div>
            </div>

            <div className={styles.metricGrid}>
              <div className={styles.metric}>
                <span>نماذج منافسين</span>
                <strong>{profile.competitors.length}</strong>
                <small>أمثلة توضيحية</small>
              </div>
              <div className={styles.metric}>
                <span>مستوى المنافسة</span>
                <strong className={styles.metricAmber}>{profile.competition}</strong>
                <small>تقدير تجريبي</small>
              </div>
              <div className={styles.metric}>
                <span>حركة الأشخاص</span>
                <strong className={styles.metricGreen}>{profile.footfall}</strong>
                <small>نمط افتراضي</small>
              </div>
              <div className={styles.metric}>
                <span>فرضيات فرص</span>
                <strong>{profile.opportunities.length}</strong>
                <small>تحتاج للتحقق</small>
              </div>
            </div>
            <p className={styles.activityHint}>نوع النشاط المختار: <b>{project.name}</b></p>
          </section>
        </div>

        <div className={styles.insightsGrid}>
          <section className={styles.panel} aria-labelledby="competitors-heading">
            <div className={styles.panelHeading}>
              <div>
                <h2 id="competitors-heading">المنافسون القريبون</h2>
                <p>نماذج افتراضية مرتبة حسب المسافة</p>
              </div>
              <span className={styles.panelIcon} aria-hidden="true">⌂</span>
            </div>
            <div className={styles.competitorList}>
              {profile.competitors.map((competitor, index) => (
                <div className={styles.competitorRow} key={competitor.id}>
                  <span className={`${styles.competitorNumber} ${competitor.kind === "related" ? styles.numberRelated : ""}`}>{index + 1}</span>
                  <span className={styles.competitorInfo}>
                    <strong>{competitor.name}</strong>
                    <small>{competitor.category} · تجريبي</small>
                  </span>
                  <span className={styles.competitorMeta}>
                    <b>{competitor.distance} م</b>
                    <small>مسافة افتراضية</small>
                  </span>
                  <span className={styles.rating} aria-label={`تقييم افتراضي ${competitor.rating?.toFixed(1) ?? "غير متوفر"}`}>
                    ★ {competitor.rating?.toFixed(1) ?? "—"}
                  </span>
                </div>
              ))}
            </div>
            <p className={styles.panelFootnote}>الأسماء والمسافات والتقييمات أمثلة تجريبية فقط.</p>
          </section>

          <section className={styles.panel} aria-labelledby="traffic-heading">
            <div className={styles.panelHeading}>
              <div>
                <h2 id="traffic-heading">حركة الأشخاص في المنطقة</h2>
                <p>مقارنة افتراضية بين فترتين من اليوم</p>
              </div>
              <span className={`${styles.panelIcon} ${styles.peopleIcon}`} aria-hidden="true">●●●</span>
            </div>
            <div className={styles.chartLegend}>
              <span><i className={styles.morningKey} /> صباحاً</span>
              <span><i className={styles.eveningKey} /> مساءً</span>
            </div>
            <div className={styles.chart}>
              <svg viewBox="0 0 540 190" role="img" aria-label="رسم تجريبي يقارن حركة الأشخاص صباحاً ومساءً">
                <defs>
                  <linearGradient id="market-traffic-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#10a67a" stopOpacity=".22" />
                    <stop offset="100%" stopColor="#10a67a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[44, 88, 132, 176].map((y) => <line key={y} x1="36" x2="500" y1={y} y2={y} className={styles.chartGrid} />)}
                <path d={areaPath(profile.morningTraffic)} fill="url(#market-traffic-fill)" />
                <path d={linePath(profile.morningTraffic)} className={styles.morningLine} />
                <path d={linePath(profile.eveningTraffic)} className={styles.eveningLine} />
                {profile.morningTraffic.map((value, index) => (
                  <circle key={`morning-${index}`} cx={36 + index * 116} cy={172 - value * 1.35} r="4" className={styles.morningPoint} />
                ))}
                {profile.eveningTraffic.map((value, index) => (
                  <circle key={`evening-${index}`} cx={36 + index * 116} cy={172 - value * 1.35} r="3.5" className={styles.eveningPoint} />
                ))}
              </svg>
              <div className={styles.chartLabels}>
                {trafficLabels.map((label) => <span key={label}>{label}</span>)}
              </div>
            </div>
            <div className={styles.trafficNote}>
              <span>الأيام النشطة في المثال</span>
              <strong>{profile.activeDays}</strong>
            </div>
            <p className={styles.panelFootnote}>منحنيات توضيحية فقط؛ لا تستند إلى قياس فعلي.</p>
          </section>

          <section className={styles.panel} aria-labelledby="opportunities-heading">
            <div className={styles.panelHeading}>
              <div>
                <h2 id="opportunities-heading">الفرص المتاحة</h2>
                <p>أفكار أولية لنشاط {project.name}</p>
              </div>
              <span className={`${styles.panelIcon} ${styles.opportunityIcon}`} aria-hidden="true">✦</span>
            </div>
            <div className={styles.opportunityList}>
              {profile.opportunities.map((opportunity) => (
                <article className={styles.opportunity} key={opportunity.title}>
                  <span className={styles.opportunityCheck} aria-hidden="true">✓</span>
                  <div>
                    <strong>{opportunity.title}</strong>
                    <p>{opportunity.detail}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className={styles.panelFootnote}>هذه فرضيات تحتاج إلى تحقق ميداني قبل اعتمادها.</p>
          </section>
        </div>

        <section className={styles.finalRecommendation} aria-labelledby="final-recommendation-heading">
          <div className={styles.finalBadge} aria-hidden="true">✓</div>
          <div className={styles.finalCopy}>
            <div className={styles.finalTitleRow}>
              <h2 id="final-recommendation-heading">التوصية الاسترشادية</h2>
              <span className={styles.demoTag}>تجريبية</span>
            </div>
            <p>{profile.recommendation}</p>
            <small>مؤشر ملاءمة توضيحي للمنطقة: {fitScore}% · تحقق من البيانات ميدانياً قبل اتخاذ القرار.</small>
          </div>
          <div className={styles.fitScore} aria-label={`مؤشر ملاءمة تجريبي ${fitScore} بالمئة`}>{fitScore}<small>%</small></div>
        </section>
      </div>
    </JourneyShell>
  );
}
