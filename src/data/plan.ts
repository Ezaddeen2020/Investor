/** المحاور بالأسابيع: 0 = أسبوع 20 ديسمبر، 8 = أسبوع 14 فبراير */
export const weeks = ["20 ديس", "27 ديس", "3 يناير", "10 يناير", "17 يناير", "24 يناير", "31 يناير", "7 فبراير", "14 فبراير"];

export const timeline = [
  { task: "التراخيص والإجراءات", start: 0, length: 2, color: "var(--navy)" },
  { task: "طلب عروض أسعار المعدات", start: 1, length: 2, color: "var(--blue)" },
  { task: "أعمال الموقع والتجهيز", start: 2, length: 5, color: "var(--gold)" },
  { task: "توريد المعدات", start: 3, length: 3, color: "var(--blue)" },
  { task: "التركيب والاختبار", start: 6, length: 2, color: "#0a7aae" },
  { task: "التوظيف", start: 5, length: 3, color: "#3f6f84" },
  { task: "التدريب", start: 7, length: 2, color: "#3f6f84" },
  { task: "التسويق الافتتاحي", start: 6, length: 3, color: "#5b6b76" },
  { task: "الافتتاح", start: 8, length: 1, color: "var(--danger)" },
];

export const hiring = [
  { role: "باريستا", count: 2, salary: 4000 },
  { role: "كاشير", count: 1, salary: 3000 },
  { role: "مساعد وخدمة", count: 1, salary: 3000 },
];
