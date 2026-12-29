/**
 * Fills the development dataset with SAMPLE content for testing layout,
 * right-to-left text and filters. Never real pieces: every title starts with
 * "דוגמה" or "SAMPLE", and every link points to example.com.
 *
 * Run from studio/: npm run seed:samples
 * Safe to rerun: fixed IDs, so it replaces rather than duplicates.
 */
import { getCliClient } from "sanity/cli";

const DATASET = "development";
const client = getCliClient({ apiVersion: "2025-01-01" }).withConfig({ dataset: DATASET });

if (client.config().dataset !== DATASET) {
  throw new Error(`Refusing to seed "${client.config().dataset}": samples only go to ${DATASET}.`);
}

const ref = (id: string) => ({ _type: "reference" as const, _ref: id });
const keyedRef = (id: string) => ({ ...ref(id), _key: id });

// Same categories as production (confirmed by Yaniv, CLAUDE.md section 6).
const topics = [
  ["health", "בריאות ורפואה", "Health and medicine"],
  ["real-estate", 'נדל"ן, אדריכלות והתחדשות עירונית', "Real estate, architecture and urban renewal"],
  ["finance", "פיננסים, השקעות וביטוח", "Finance, investment and insurance"],
  ["law", "משפט", "Law"],
  ["technology", "טכנולוגיה והייטק", "Technology and hi-tech"],
  ["energy", "אנרגיה ותשתיות", "Energy and infrastructure"],
  ["eurovision", "אירוויזיון ותרבות", "Eurovision and culture"],
] as const;

const formats = [
  ["features", "כתבות עיתונאיות", "Journalistic features"],
  ["sponsored", "תוכן שיווקי", "Sponsored content"],
  ["expert-columns", "טורי מומחים", "Expert columns"],
  ["studio-scripts", "תסריטי אולפן (וידאו)", "Studio scripts (video)"],
  ["podcast-scripts", "תסריטי פודקאסט", "Podcast scripts"],
  ["media-commentary", "פרשנות בתקשורת", "Media commentary"],
] as const;

const outlets = [
  ["haaretz", "הארץ", "Haaretz"],
  ["themarker", "TheMarker", "TheMarker"],
  ["walla", "וואלה", "Walla"],
  ["sample-radio", "רדיו לדוגמה", "Sample Radio"],
] as const;

type SamplePiece = {
  id: string;
  title: string;
  outlet: string;
  date: string;
  language: "he" | "en";
  topics: string[];
  format: string;
  section?: string;
  summaryHe?: string;
  summaryEn?: string;
  sponsored?: boolean;
  featured?: boolean;
  unlisted?: boolean;
  /** Attach a sample print scan; "pdf" also drops the web link, to test a print-only piece. */
  print?: "image" | "pdf";
};

// Health, real estate and finance get 3+ public pieces, and so do the
// features and sponsored formats: they show in the filters. Law has one and
// should stay hidden until it grows. Piece 9 is unlisted and must not count. Titles mix Hebrew with Latin
// names, acronyms, numbers and punctuation to test bidirectional text.
const pieces: SamplePiece[] = [
  { id: "1", title: "דוגמה: כותרת ארוכה לבדיקת עימוד, עם TheMarker ו-AI באמצע המשפט", outlet: "themarker", date: "2025-11-12", language: "he", topics: ["health"], format: "features", section: "מוסף בריאות", summaryHe: "תקציר לדוגמה בעברית, משפט אחד או שניים.", summaryEn: "A sample one-line English summary.", featured: true, print: "image" },
  { id: "2", title: "דוגמה: 3 שאלות על ESG, ומה התשובה?", outlet: "themarker", date: "2025-09-03", language: "he", topics: ["finance", "energy"], format: "sponsored", sponsored: true },
  { id: "3", title: "דוגמה: כותרת קצרה", outlet: "haaretz", date: "2025-06-21", language: "he", topics: ["health", "finance"], format: "expert-columns", featured: true, print: "pdf" },
  { id: "4", title: "דוגמה: התחדשות עירונית ב-2025 – פרויקט \"תמ\"א 38\" (שלב ב')", outlet: "haaretz", date: "2025-03-14", language: "he", topics: ["real-estate"], format: "features" },
  { id: "5", title: "דוגמה: כותרת עם מספרים 1,250 ₪ ו-15% בתוך הטקסט", outlet: "themarker", date: "2024-12-02", language: "he", topics: ["real-estate", "finance"], format: "sponsored", sponsored: true },
  { id: "6", title: "דוגמה: פודקאסט על בינה מלאכותית ו-Big Data", outlet: "walla", date: "2024-08-19", language: "he", topics: ["technology", "health"], format: "sponsored", sponsored: true },
  { id: "7", title: "SAMPLE: An English headline to test a left-to-right card on the Hebrew site", outlet: "haaretz", date: "2024-05-30", language: "en", topics: ["eurovision"], format: "features", summaryEn: "A sample English summary." },
  { id: "8", title: "דוגמה: כותרת בנושא משפט", outlet: "walla", date: "2023-11-07", language: "he", topics: ["law", "real-estate"], format: "studio-scripts" },
  { id: "9", title: "דוגמה: פריט לא רשום, לא אמור להופיע ברשימות", outlet: "haaretz", date: "2023-04-11", language: "he", topics: ["real-estate"], format: "features", unlisted: true },
];

// Placeholder print scans, generated here so no real page is ever uploaded.
const sampleSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="1754" viewBox="0 0 1240 1754">
<rect width="1240" height="1754" fill="#f4f1ea"/><rect x="80" y="80" width="1080" height="1594" fill="none" stroke="#999" stroke-width="4"/>
<text x="620" y="877" font-family="sans-serif" font-size="96" text-anchor="middle" fill="#666">SAMPLE print page</text></svg>`;

function samplePdf(): string {
  const text = "BT /F1 36 Tf 72 760 Td (SAMPLE print page) Tj ET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${text.length} >>\nstream\n${text}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((body, i) => {
    const offset = pdf.length;
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
    return offset;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
  return pdf + `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
}

// Sanity stores assets by content hash, so reruns reuse the same files.
const [imageAsset, pdfAsset] = await Promise.all([
  client.assets.upload("file", Buffer.from(sampleSvg), { filename: "sample-print-page.svg", contentType: "image/svg+xml" }),
  client.assets.upload("file", Buffer.from(samplePdf()), { filename: "sample-print-page.pdf", contentType: "application/pdf" }),
]);
const printFile = (kind: SamplePiece["print"]) =>
  kind && { _type: "file", asset: ref(kind === "pdf" ? pdfAsset._id : imageAsset._id) };

const tx = client.transaction();

topics.forEach(([slug, he, en], i) =>
  tx.createOrReplace({ _id: `sample-topic-${slug}`, _type: "topic", titleHe: he, titleEn: en, slug: { _type: "slug", current: slug }, order: (i + 1) * 10 }),
);
formats.forEach(([slug, he, en], i) =>
  tx.createOrReplace({ _id: `sample-format-${slug}`, _type: "format", titleHe: he, titleEn: en, slug: { _type: "slug", current: slug }, order: (i + 1) * 10 }),
);
outlets.forEach(([id, he, en]) =>
  tx.createOrReplace({ _id: `sample-outlet-${id}`, _type: "outlet", nameHe: he, nameEn: en }),
);

for (const p of pieces) {
  tx.createOrReplace({
    _id: `sample-piece-${p.id}`,
    _type: "piece",
    title: p.title,
    slug: { _type: "slug", current: `sample-${p.outlet}-${p.date.slice(0, 7)}-${p.id}` },
    outlet: ref(`sample-outlet-${p.outlet}`),
    section: p.section,
    publishedAt: p.date,
    language: p.language,
    topics: p.topics.map((t) => keyedRef(`sample-topic-${t}`)),
    format: ref(`sample-format-${p.format}`),
    summaryHe: p.summaryHe,
    summaryEn: p.summaryEn,
    externalUrl: p.print === "pdf" ? undefined : `https://example.com/sample-${p.id}`,
    printFile: printFile(p.print),
    isSponsored: p.sponsored ?? false,
    featured: p.featured ?? false,
    visibility: p.unlisted ? "unlisted" : "public",
  });
}

tx.createOrReplace({
  _id: "sample-appearance-1",
  _type: "appearance",
  show: "SAMPLE show",
  outlet: ref("sample-outlet-sample-radio"),
  date: "2025-05-17",
  url: "https://example.com/sample-recording",
  topic: ref("sample-topic-eurovision"),
});

tx.createOrReplace({
  _id: "siteSettings",
  _type: "siteSettings",
  nameHe: "יניב דורנבוש",
  nameEn: "Yaniv Dornbush",
  taglineHe: "TO BE PROVIDED",
  taglineEn: "TO BE PROVIDED",
  locationEn: "Berlin",
  email: "yanivdr@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/yanivdornbush",
  muckRackUrl: "https://muckrack.com/yaniv-dornbush/articles",
});

const result = await tx.commit();
console.log(`Seeded ${result.results.length} sample documents into "${DATASET}".`);
