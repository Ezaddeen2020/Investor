const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

export const formatNumber = (value: number) => numberFormat.format(value);

export const formatSAR = (value: number) => `${formatNumber(value)} ر.س`;
