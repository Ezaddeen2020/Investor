/** المتاجر المعتمدة فقط. أي نتيجة من متجر آخر تُستبعد. */
export const allowedStores = [
  { name: "نون", pattern: /noon|(^|\s)نون($|[\s.])/i },
  { name: "إكسترا", pattern: /(^|\s)extra($|[\s.])|(^|\s)[إا]كسترا($|[\s.])/i },
  { name: "جرير", pattern: /jarir|جرير/i },
  { name: "تيمو", pattern: /(^|\s)temu($|[\s.])|(^|\s)تيمو($|[\s.])/i },
  { name: "أمازون", pattern: /amazon|[أا]مازون/i },
  // "علي إكسبرس" تابع لمجموعة علي بابا
  { name: "علي بابا", pattern: /alibaba|aliexpress|علي ?بابا|علي ?[إا]كسبر[يي]?س/i },
];

export const isAllowedStore = (source: string) => allowedStores.some((s) => s.pattern.test(source));

export const allowedStoreNames = allowedStores.map((s) => s.name).join("، ");
