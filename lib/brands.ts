/**
 * Fallback magazine / newspaper brand data.
 * Replace with directus.brands('magazines') once the CMS is live.
 */

export type Brand = {
  slug: string;
  name: string;
  meta: string;
  coverUrl?: string; // optional — falls back to label block
};

export const MAGAZINE_BRANDS: Brand[] = [
  { slug: 'al-jazeera', name: 'Al Jazeera', meta: 'Monthly · 2014 – present' },
  { slug: 'bbc', name: 'BBC', meta: 'Weekly · 2008 – present' },
  { slug: 'the-economist', name: 'The Economist', meta: 'Weekly · 1999 – present' },
  { slug: 'time-magazine', name: 'Time Magazine', meta: 'Weekly · 2005 – present' },
  { slug: 'national-geographic', name: 'National Geographic', meta: 'Monthly · 2011 – present' },
  { slug: 'the-guardian-weekly', name: 'The Guardian Weekly', meta: 'Weekly · 2012 – present' },
  { slug: 'frontline', name: 'Frontline', meta: 'Bi-weekly · 2003 – present' },
  { slug: 'outlook-india', name: 'Outlook India', meta: 'Weekly · 2005 – present' },
  { slug: 'india-today', name: 'India Today', meta: 'Weekly · 2000 – present' },
  { slug: 'foreign-policy', name: 'Foreign Policy', meta: 'Monthly · 2008 – present' },
  { slug: 'himal-southasian', name: 'Himal Southasian', meta: 'Monthly · 2004 – present' },
  { slug: 'the-wire', name: 'The Wire', meta: 'Monthly · 2015 – present' },
];

export const NEWSPAPER_BRANDS: Brand[] = [
  { slug: 'kashmir-times', name: 'Kashmir Times', meta: 'Daily · Jammu · 1954 – present' },
  { slug: 'greater-kashmir', name: 'Greater Kashmir', meta: 'Daily · Srinagar · 1989 – present' },
  { slug: 'rising-kashmir', name: 'Rising Kashmir', meta: 'Daily · Srinagar · 2008 – present' },
  { slug: 'the-hindu', name: 'The Hindu', meta: 'Daily · Chennai · 1878 – present' },
  { slug: 'the-tribune', name: 'The Tribune', meta: 'Daily · Chandigarh · 1881 – present' },
  { slug: 'kashmir-observer', name: 'Kashmir Observer', meta: 'Daily · Srinagar · 2004 – present' },
];

export function getBrand(list: Brand[], slug: string): Brand | undefined {
  return list.find((b) => b.slug === slug);
}

// Deterministic synthetic issue list so each brand renders consistently
export function generateIssues(brand: Brand, cadence: 'weekly' | 'monthly' | 'daily' = 'monthly') {
  const count = cadence === 'daily' ? 2000 : cadence === 'weekly' ? 300 : 60;
  const issues = [];
  const start = new Date(2019, 0, 1);
  const stepDays = cadence === 'daily' ? 1 : cadence === 'weekly' ? 7 : 30;
  for (let i = 0; i < count; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i * stepDays);
    const issueNum = i + 1;
    issues.push({
      num: issueNum,
      title: `${brand.name} — Issue #${issueNum}`,
      date: d.toISOString().slice(0, 10),
      year: d.getFullYear(),
      pages: 16 + ((issueNum * 7) % 32),
      pdfHref: `/pdfs/${brand.slug}-${issueNum}.pdf`,
    });
  }
  return issues.reverse(); // newest first
}
