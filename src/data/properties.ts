import type { District, Property } from "@/types";

export const properties: Property[] = [
  { id: "r80", district: "الراجحي", street: "قرب طريق الملك عبدالعزيز", area: 80, annualRent: 76_000, pricePerMeter: 950, frontage: 8, pin: { x: 33, y: 40 } },
  { id: "r95", district: "الراجحي", street: "شارع التحلية", area: 95, annualRent: 90_250, pricePerMeter: 950, frontage: 10, pin: { x: 42, y: 59 } },
  { id: "r70", district: "الراجحي", street: "خلف حديقة الواحة", area: 70, annualRent: 66_500, pricePerMeter: 950, frontage: 6, pin: { x: 30, y: 63 } },
  { id: "o80", district: "العليا", street: "طريق الجامعة", area: 80, annualRent: 100_000, pricePerMeter: 1250, frontage: 9, pin: { x: 63, y: 34 } },
  { id: "o110", district: "العليا", street: "قرب دوّار الجامعة", area: 110, annualRent: 137_500, pricePerMeter: 1250, frontage: 12, pin: { x: 78, y: 50 } },
  { id: "o60", district: "العليا", street: "شارع جانبي هادئ", area: 60, annualRent: 75_000, pricePerMeter: 1250, frontage: 5, pin: { x: 66, y: 53 } },
];

export const districtStats: Record<District, { pricePerMeter: number; competitors: number; fit: number }> = {
  الراجحي: { pricePerMeter: 950, competitors: 6, fit: 86 },
  العليا: { pricePerMeter: 1250, competitors: 11, fit: 78 },
};
