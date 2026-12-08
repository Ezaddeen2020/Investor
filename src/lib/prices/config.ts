const wholeNumber = (value: string | undefined, fallback: number) => {
  const number = Number(value);
  return value?.trim() && Number.isInteger(number) && number >= 0 ? number : fallback;
};

export const pricesConfig = () => ({
  provider: process.env.PRICES_PROVIDER?.trim() || "mock",
  cacheDays: wholeNumber(process.env.PRICES_CACHE_DAYS, 7),
  /** عدد عمليات البحث وليس الأرصدة (مع Serper كل بحث رصيدان) */
  monthlyLimit: wholeNumber(process.env.PRICES_MONTHLY_LIMIT, 450),
  dataFile: process.env.PRICES_DATA_FILE?.trim() || ".data/prices.json",
});
