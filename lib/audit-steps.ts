export type AuditStep = {
  id: number;
  label: string;
  feed: string;
  duration: number;
};

export type AuditPage = {
  url: string;
  label: string;
};

export const STEPS: AuditStep[] = [
  { id: 1, label: 'CAPTURE', feed: 'Capturing homepage and 4 subpages', duration: 4000 },
  { id: 2, label: 'TRUST', feed: 'Analysing trust signals and conversion', duration: 4500 },
  { id: 3, label: 'SEO', feed: 'Checking search visibility for Madrid keywords', duration: 4000 },
  { id: 4, label: 'DIRECTORIES', feed: 'Scoring Baxtel, Cloudscene, DataCenterMap', duration: 5000 },
  { id: 5, label: 'AI CITATION', feed: 'Testing AI search citation (ChatGPT, Perplexity)', duration: 4000 },
  { id: 6, label: 'BENCHMARK', feed: 'Benchmarking against 3 competitors', duration: 4500 },
  { id: 7, label: 'REPORT', feed: 'Generating your full report', duration: 4000 },
];

export const FACTS: string[] = [
  '83% of data center buyers decide before contacting a vendor.',
  'The average DC operator website converts at 0.7%.',
  'Equinix updated their Baxtel profile last week. When did you?',
  'Operators with PUE published rank 38% higher in organic search.',
  'Only 12% of European colo operators surface pricing on their site.',
  'ChatGPT cites a regional operator in 1 in 23 buyer queries on average.',
];

export const PAGES: AuditPage[] = [
  { url: 'gigas.com', label: 'Homepage' },
  { url: 'gigas.com/locations/madrid', label: 'Location' },
  { url: 'gigas.com/certifications', label: 'Certifications' },
  { url: 'gigas.com/sustainability', label: 'Sustainability' },
  { url: 'gigas.com/contact', label: 'Contact / RFP' },
  { url: 'gigas.com/pricing', label: 'Pricing' },
];

export const TOTAL_DURATION = STEPS.reduce((s, x) => s + x.duration, 0);
