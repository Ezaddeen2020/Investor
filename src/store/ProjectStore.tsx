"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { projects, requirementsOf, type ProjectTemplate } from "@/data/projects";
import { properties } from "@/data/properties";
import { buildCostItems, totalsByCategory } from "@/lib/calc";
import { defaultStaffRequirements, staffTotals, type StaffRequirement, type StaffRole } from "@/lib/staff";
import { useSavedProjectId } from "./useSavedProjectId";
import type { BusinessSetup, CartLine, CostItem, EquipmentCart, LeaseTerms, Quantities, SelectedItem } from "@/types";

/** كل ما يخص مشروعاً واحداً. لكل مشروع نسخته حتى لا تختلط التكاليف. */
type ProjectState = {
  cart: EquipmentCart;
  required: Quantities;
  budget: number;
  propertyId: string;
  lease: LeaseTerms;
  setup: BusinessSetup;
  seats: number;
  excludedIds: string[];
  customItems: CostItem[];
  staff: StaffRole[];
  requirements: StaffRequirement[];
  /** التأمين الصحي السنوي للموظف، يدخله المستثمر */
  insurance: number;
  smallExemption: boolean;
};

const estimateLine = (id: string, name: string, price: number, quantity: number): CartLine => ({
  item: { id: `estimate-${id}`, name, store: "سعر تقديري", price, demo: true, fetchedAt: "" },
  quantity,
});

function initialState(project: ProjectTemplate): ProjectState {
  const requirements = requirementsOf(project);
  return {
    cart: Object.fromEntries(requirements.map((r) => [r.id, [estimateLine(r.id, r.name, r.estimate, r.quantity)]])),
    required: Object.fromEntries(requirements.map((r) => [r.id, r.quantity])),
    budget: project.budget,
    propertyId: project.propertyId,
    lease: { installments: 2, depositRate: 0.05, broker: true, registration: true, utilitiesDeposit: true },
    setup: project.setup,
    seats: project.seats ?? 0,
    excludedIds: [],
    customItems: [],
    staff: project.hiring.map((h, index) => ({ ...h, id: `${project.id}-${index}`, saudi: 0 })),
    requirements: defaultStaffRequirements,
    insurance: 0,
    smallExemption: false,
  };
}

/** عدد العاملين يأتي من فريق العمل في صفحة الموظفين */
const setupOf = (state: ProjectState): BusinessSetup => ({ ...state.setup, workers: staffTotals(state.staff).count });

function costsOf(project: ProjectTemplate, state: ProjectState) {
  const property = properties.find((p) => p.id === state.propertyId) ?? properties[0];
  const costItems = [...buildCostItems(project, property, state.lease, setupOf(state), state.cart), ...state.customItems];
  const totals = totalsByCategory(costItems.filter((i) => !state.excludedIds.includes(i.id)));
  return { property, costItems, totals };
}

const isEstimate = (line: CartLine) => line.item.id.startsWith("estimate-");

/**
 * الحالة في الذاكرة (تضيع عند تحديث الصفحة).
 * عند ربط الباك اند تُستبدل بقراءة وحفظ المشروع من قاعدة البيانات.
 */
function useProjectStoreState() {
  const [projectId, setProjectId] = useSavedProjectId();
  const [states, setStates] = useState(
    () => Object.fromEntries(projects.map((p) => [p.id, initialState(p)])) as Record<ProjectTemplate["id"], ProjectState>,
  );
  const [city, setCity] = useState("تبوك");
  const [experience, setExperience] = useState("مبتدئ");

  const project = projects.find((p) => p.id === projectId) ?? projects[0];
  const state = states[project.id];
  const { property, costItems, totals } = useMemo(() => costsOf(project, state), [project, state]);

  const overview = useMemo(
    () => projects.map((p) => ({ project: p, state: states[p.id], ...costsOf(p, states[p.id]) })),
    [states],
  );

  const update = (change: (current: ProjectState) => Partial<ProjectState>) =>
    setStates((all) => ({ ...all, [project.id]: { ...all[project.id], ...change(all[project.id]) } }));

  const setLines = (requirementId: string, change: (lines: CartLine[]) => CartLine[]) =>
    update((s) => ({ cart: { ...s.cart, [requirementId]: change(s.cart[requirementId] ?? []) } }));

  /** يضيف المنتج أو يغيّر عدده. العدد 0 يحذفه. أول منتج حقيقي يستبدل السعر التقديري. */
  const setItemQuantity = (requirementId: string, item: SelectedItem, quantity: number) => {
    const count = Math.min(999, Math.max(0, Math.floor(quantity) || 0));
    setLines(requirementId, (lines) => {
      const others = lines.filter((l) => !isEstimate(l) || l.item.id === item.id);
      const exists = others.some((l) => l.item.id === item.id);
      if (count === 0) return others.filter((l) => l.item.id !== item.id);
      return exists
        ? others.map((l) => (l.item.id === item.id ? { ...l, quantity: count } : l))
        : [...others, { item, quantity: count }];
    });
    update((s) => ({ excludedIds: s.excludedIds.filter((id) => id !== `equipment-${requirementId}-${item.id}`) }));
  };

  const withRequired = (s: ProjectState, quantities: Quantities): Partial<ProjectState> => ({
    required: { ...s.required, ...quantities },
    // السعر التقديري يتبع العدد المطلوب، أما اختيارات المستثمر فلا تتغير
    cart: Object.fromEntries(
      Object.entries(s.cart).map(([id, lines]) => [
        id,
        id in quantities ? lines.map((l) => (isEstimate(l) ? { ...l, quantity: quantities[id] } : l)) : lines,
      ]),
    ),
  });

  const setRequired = (requirementId: string, quantity: number) =>
    update((s) => withRequired(s, { [requirementId]: quantity }));

  // عدد المقاعد يحدد كمية الطاولات (4 مقاعد للطاولة) والكراسي
  const applySeats = (count: number) =>
    update((s) => {
      const prefix = project.id === "restaurant" ? "r-" : "";
      return { seats: count, ...withRequired(s, { [`${prefix}tables`]: Math.ceil(count / 4), [`${prefix}chairs`]: count }) };
    });

  return {
    project, setProjectId, overview,
    city, setCity, experience, setExperience,
    cart: state.cart, required: state.required, setItemQuantity, setRequired,
    budget: state.budget, setBudget: (budget: number) => update(() => ({ budget })),
    property, setPropertyId: (propertyId: string) => update(() => ({ propertyId })),
    lease: state.lease, setLease: (lease: LeaseTerms) => update(() => ({ lease })),
    staff: state.staff,
    setStaffRole: (id: string, change: Partial<StaffRole>) =>
      update((s) => ({ staff: s.staff.map((r) => (r.id === id ? { ...r, ...change } : r)) })),
    addStaffRole: (role: StaffRole) => update((s) => ({ staff: [...s.staff, role] })),
    removeStaffRole: (id: string) => update((s) => ({ staff: s.staff.filter((r) => r.id !== id) })),
    requirements: state.requirements,
    setRequirements: (requirements: StaffRequirement[]) => update(() => ({ requirements })),
    insurance: state.insurance, setInsurance: (insurance: number) => update(() => ({ insurance })),
    smallExemption: state.smallExemption, setSmallExemption: (smallExemption: boolean) => update(() => ({ smallExemption })),
    setup: setupOf(state), setSetup: (setup: BusinessSetup) => update(() => ({ setup })),
    seats: state.seats, applySeats,
    excludedIds: state.excludedIds,
    setExcludedIds: (excludedIds: string[]) => update(() => ({ excludedIds })),
    setCustomItems: (change: (items: CostItem[]) => CostItem[]) => update((s) => ({ customItems: change(s.customItems) })),
    costItems, totals,
  };
}

const ProjectContext = createContext<ReturnType<typeof useProjectStoreState> | null>(null);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  return <ProjectContext.Provider value={useProjectStoreState()}>{children}</ProjectContext.Provider>;
}

export function useProject() {
  const value = useContext(ProjectContext);
  if (!value) throw new Error("useProject must be used inside ProjectProvider");
  return value;
}

/** محتوى الصفحة يبدأ من جديد عند تغيير المشروع، حتى لا تبقى فلاتر أو نماذج المشروع السابق */
export function ProjectMain({ children }: { children: React.ReactNode }) {
  const { project } = useProject();
  return <main key={project.id}>{children}</main>;
}
