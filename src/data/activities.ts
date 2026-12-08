import type { Activity } from "@/types";

export const activities: Activity[] = [
  { id: "cafe", name: "Café", nameAr: "مقهى عام", capital: "150 – 300 ألف", area: "50 – 100 م²", staff: "4 – 8", payback: "14 – 20 شهراً", complexity: "متوسط", requirements: "بلدية · دفاع مدني", audience: "عائلات وموظفون" },
  { id: "specialty", name: "Specialty Coffee", nameAr: "قهوة مختصة", capital: "180 – 400 ألف", area: "40 – 90 م²", staff: "3 – 6", payback: "12 – 18 شهراً", complexity: "مرتفع (مهارة باريستا)", requirements: "بلدية · دفاع مدني", audience: "شباب ومحبو القهوة" },
  { id: "qsr", name: "QSR", nameAr: "مطعم وجبات سريعة", capital: "250 – 700 ألف", area: "80 – 200 م²", staff: "8 – 15", payback: "16 – 24 شهراً", complexity: "مرتفع (مطبخ وتهوية)", requirements: "بلدية · مطبخ · شفط", audience: "مرور سريع ووجبات" },
];
