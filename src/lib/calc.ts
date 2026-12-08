import type { BusinessSetup, CostItem, GovFee, LeaseTerms, Property, Quantities, Selections } from "@/types";
import { allRequirements } from "@/data/requirements";
import { formatNumber } from "./format";

export const sum = <T>(items: T[], pick: (item: T) => number) =>
  items.reduce((total, item) => total + pick(item), 0);

const BROKER_RATE = 0.025;
const REGISTRATION_FEE = 250;
const UTILITIES_DEPOSIT = 1000;

export function propertyCosts(property: Property, terms: LeaseTerms) {
  const rent = property.annualRent;
  const advance = Math.round(rent / terms.installments);
  const deposit = Math.round(rent * terms.depositRate);
  const broker = terms.broker ? Math.round(rent * BROKER_RATE) : 0;
  const registration = terms.registration ? REGISTRATION_FEE : 0;
  const utilities = terms.utilitiesDeposit ? UTILITIES_DEPOSIT : 0;
  const extras = deposit + broker + registration + utilities;
  return {
    advance, deposit, broker, registration, utilities, extras,
    refundable: deposit + utilities,
    cashAtSigning: advance + extras,
  };
}

/**
 * رسوم تقديرية للعرض. قيمتا "عقد التأسيس" للشركة و"الدفاع المدني" لما فوق 100 م²
 * افتراضيتان (غير موجودتين في التصميم) ويجب تأكيدهما.
 */
export function governmentFees(setup: BusinessSetup, area: number): GovFee[] {
  const company = setup.entity === "company";
  const permits = (setup.outdoorSeating ? 800 : 0) + (setup.delivery ? 300 : 0);
  const none = "غير مطلوب لمنشأتك";
  const fee = (
    id: string, name: string, authority: string, method: string,
    amount: number, duration: string, confidence: GovFee["confidence"] = "confirmed",
  ): GovFee => ({
    id, name, authority, amount, confidence,
    method: amount ? method : none,
    duration: amount ? duration : "لا ينطبق",
  });

  return [
    fee("name", "حجز الاسم التجاري", "وزارة التجارة", "رسم ثابت", 100, "فوري"),
    fee("cr", "السجل التجاري", "وزارة التجارة", "رسم ثابت", 200, "يوم"),
    fee("contract", "عقد التأسيس", "وزارة التجارة", "رسم ثابت", company ? 1200 : 0, "يوم"),
    fee("chamber", "اشتراك الغرفة التجارية", "غرفة تبوك", "اشتراك سنوي", setup.chamber ? 400 : 0, "يوم"),
    fee("municipal", "رخصة البلدية", "أمانة تبوك", `25 ر.س × ${area} م²`, 25 * area, "3 – 7 أيام"),
    fee("civil", "تصريح السلامة والدفاع المدني", "الدفاع المدني", area <= 100 ? "مساحة حتى 100 م²" : "مساحة فوق 100 م²", area <= 100 ? 700 : 1000, "2 – 5 أيام"),
    fee("sign", "رسوم اللوحات الإعلانية", "أمانة تبوك", `200 ر.س × ${setup.signArea} م²`, 200 * setup.signArea, "2 – 4 أيام", "estimated"),
    fee("health", "الشهادات الصحية للعاملين", "وزارة الصحة", `150 ر.س × ${setup.workers} عاملين`, 150 * setup.workers, "يومان"),
    fee("permits", "تصاريح إضافية للنشاط", "حسب الجهة", "حسب التصاريح المختارة", permits, "حسب الجهة"),
  ];
}

export function buildCostItems(
  property: Property, terms: LeaseTerms, setup: BusinessSetup,
  selections: Selections, quantities: Quantities,
): CostItem[] {
  const extra = propertyCosts(property, terms);
  const item = (
    id: string, category: CostItem["category"], name: string, detail: string,
    amount: number, confidence: CostItem["confidence"] = "estimated",
  ): CostItem => ({ id, category, name, detail, amount, confidence });

  const equipment: CostItem[] = allRequirements.flatMap((r) => {
    const chosen = selections[r.id];
    if (!chosen) return [];
    const quantity = quantities[r.id];
    return item(
      `equipment-${r.id}`, "equipment", chosen.name,
      `${r.name} · ${chosen.store} · ${quantity} × ${formatNumber(chosen.price)} ر.س`,
      Math.round(chosen.price * quantity * 100) / 100,
      "confirmed",
    );
  });

  return [
    ...governmentFees(setup, property.area).map((f) =>
      item(`gov-${f.id}`, "government", f.name, f.amount ? `${f.method} · ${f.authority}` : "لا ينطبق", f.amount, f.confidence),
    ),
    item("rent", "rent", `الإيجار السنوي · محل ${property.area} م² · حي ${property.district}`, `${formatNumber(property.pricePerMeter)} ر.س/م² · من إعلانات العقارات`, property.annualRent, "confirmed"),
    item("deposit", "property", "تأمين الإيجار", `${terms.depositRate * 100}% من الإيجار · قابل للاسترداد`, extra.deposit),
    item("broker", "property", "عمولة الوسيط العقاري", "2.5% من الإيجار السنوي", extra.broker),
    item("registration", "property", "رسوم توثيق عقد الإيجار", "رسم ثابت", extra.registration),
    item("utilities", "property", "تأمين الخدمات والمرافق", "كهرباء ومياه · قابل للاسترداد", extra.utilities),
    ...equipment,
    item("design", "fitout", "تصميم وديكور داخلي", "تقدير حسب المساحة", 18000),
    item("mep", "fitout", "كهرباء وسباكة وتكييف", "أعمال الموقع", 14000),
    item("carpentry", "fitout", "نجارة وكاونتر الخدمة", "تقدير", 9000),
    item("identity", "fitout", "هوية بصرية ولوحات داخلية", "تقدير", 4000),
    item("reserve", "preopening", "احتياطي تشغيلي (3 أشهر)", "رواتب وإيجار وخدمات", 30000),
    item("materials", "preopening", "مواد خام أولية", "بن ومواد التحضير", 12000),
    item("marketing", "preopening", "تسويق الافتتاح", "حملة رقمية وعروض", 8000),
  ];
}

export function totalsByCategory(items: CostItem[]) {
  const of = (category: CostItem["category"]) =>
    sum(items.filter((i) => i.category === category), (i) => i.amount);
  return {
    government: of("government"),
    rent: of("rent"),
    property: of("property"),
    equipment: of("equipment"),
    fitout: of("fitout"),
    preopening: of("preopening"),
    total: sum(items, (i) => i.amount),
    confirmed: sum(items.filter((i) => i.confidence === "confirmed"), (i) => i.amount),
  };
}
