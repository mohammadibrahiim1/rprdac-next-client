export type Language = 'en' | 'bn';

const toBanglaDigits = (value: string | number): string => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(
    /\d/g,
    (digit) => bnDigits[Number(digit)] ?? digit,
  );
};

export const getAdmissionSessionLabel = (
  language: Language = 'en',
  referenceDate: Date = new Date(),
): string => {
  const currentYear = referenceDate.getFullYear();
  // Base admission cycle starts at 2026–2027; advances automatically each year
  const startYear = Math.max(2026, currentYear);
  const endYearShort = String((startYear + 1) % 100).padStart(2, '0');

  if (language === 'bn') {
    const startBn = toBanglaDigits(startYear);
    const endBn = toBanglaDigits(startYear + 1);
    return `ভর্তি ${startBn}–${endBn}`;
  }

  return `ADMISSION ${startYear}–${endYearShort}`;
};
