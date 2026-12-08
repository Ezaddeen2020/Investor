"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { activities } from "@/data/activities";
import { properties } from "@/data/properties";
import { allRequirements } from "@/data/requirements";
import { buildCostItems, totalsByCategory } from "@/lib/calc";
import type { Activity, BusinessSetup, CostItem, LeaseTerms, Quantities, SelectedItem, Selections } from "@/types";

const defaultSelections: Selections = Object.fromEntries(
  allRequirements.map((r) => [r.id, { ...(r.seed ?? r.demo.find((p) => p.id === r.defaultId)!), demo: true, fetchedAt: "" }]),
);
const defaultQuantities: Quantities = Object.fromEntries(allRequirements.map((r) => [r.id, r.quantity]));

/**
 * حالة المشروع في الذاكرة (تضيع عند تحديث الصفحة).
 * عند ربط الباك اند تُستبدل بقراءة وحفظ المشروع من قاعدة البيانات.
 */
function useProjectState() {
  const [activityId, setActivityId] = useState<Activity["id"]>("specialty");
  const [city, setCity] = useState("تبوك");
  const [budget, setBudget] = useState(250_000);
  const [experience, setExperience] = useState("مبتدئ");
  const [selections, setSelections] = useState<Selections>(defaultSelections);
  const [quantities, setQuantities] = useState<Quantities>(defaultQuantities);
  const [propertyId, setPropertyId] = useState("r80");
  const [lease, setLease] = useState<LeaseTerms>({ installments: 2, depositRate: 0.05, broker: true, registration: true, utilitiesDeposit: true });
  const [setup, setSetup] = useState<BusinessSetup>({ entity: "individual", workers: 4, signArea: 6, chamber: true, outdoorSeating: false, delivery: false });
  const [seats, setSeats] = useState(24);
  const [excludedIds, setExcludedIds] = useState<string[]>([]);
  const [customItems, setCustomItems] = useState<CostItem[]>([]);

  const property = properties.find((p) => p.id === propertyId) ?? properties[0];
  const activity = activities.find((a) => a.id === activityId) ?? activities[1];

  const costItems = useMemo(
    () => [...buildCostItems(property, lease, setup, selections, quantities), ...customItems],
    [property, lease, setup, selections, quantities, customItems],
  );
  const totals = useMemo(
    () => totalsByCategory(costItems.filter((i) => !excludedIds.includes(i.id))),
    [costItems, excludedIds],
  );

  const select = (requirementId: string, item: SelectedItem) => {
    setSelections((all) => ({ ...all, [requirementId]: item }));
    setExcludedIds((ids) => ids.filter((id) => id !== `equipment-${requirementId}`));
  };
  const unselect = (requirementId: string) =>
    setSelections((all) => ({ ...all, [requirementId]: undefined }));
  const setQuantity = (requirementId: string, quantity: number) =>
    setQuantities((all) => ({ ...all, [requirementId]: quantity }));
  // عدد المقاعد يحدد كمية الطاولات (4 مقاعد للطاولة) والكراسي
  const applySeats = (count: number) => {
    setSeats(count);
    setQuantities((all) => ({ ...all, tables: Math.ceil(count / 4), chairs: count }));
  };

  return {
    activity, setActivityId, city, setCity, budget, setBudget, experience, setExperience,
    selections, quantities, select, unselect, setQuantity, property, setPropertyId, lease, setLease, setup, setSetup,
    seats, applySeats, excludedIds, setExcludedIds, setCustomItems, costItems, totals,
  };
}

const ProjectContext = createContext<ReturnType<typeof useProjectState> | null>(null);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  return <ProjectContext.Provider value={useProjectState()}>{children}</ProjectContext.Provider>;
}

export function useProject() {
  const value = useContext(ProjectContext);
  if (!value) throw new Error("useProject must be used inside ProjectProvider");
  return value;
}
