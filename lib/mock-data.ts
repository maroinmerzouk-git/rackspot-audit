export type Severity = 'high' | 'medium' | 'low';
export type Tone = 'poor' | 'warn' | 'good';
export type SurfaceKey =
  | 'homepage'
  | 'locations'
  | 'certifications'
  | 'sustainability'
  | 'rfp'
  | 'directories'
  | 'seo'
  | 'ai';

export type Finding = {
  text: string;
  tone: Tone;
};

export type DeepFinding = {
  title: string;
  severity: Severity;
  body: string;
  fix: string;
  difficulty: string;
  annotation?: 'top' | 'bottom' | null;
};

export type Surface = {
  key: SurfaceKey;
  num: string;
  name: string;
  score: number;
  tone: Tone;
  summary: string;
  findings: Finding[];
  detail?: string;
  deepFindings?: DeepFinding[];
};

export type QuickWin = {
  num: string;
  title: string;
  body: string;
  difficulty: string;
  difficultyTone: 'easy' | 'medium' | 'hard';
  surface: string;
};

export type Competitor = {
  initials: string;
  name: string;
  subtitle: string;
  score: number;
  tone: Tone | 'baseline';
  locked?: boolean;
};

export const AUDIT = {
  id: 'abc123',
  url: 'gigas.com',
  date: '14 May 2026',
  score: 34,
  percentile: '23rd',
  issuesFound: 23,
  revenueAtRisk: 127400,
} as const;

export const SURFACES: Surface[] = [
  {
    key: 'homepage',
    num: '01',
    name: 'Homepage',
    score: 28,
    tone: 'poor',
    summary:
      'Value proposition unclear above the fold. Trust signals missing. Primary CTA buried below the third scroll.',
    findings: [
      { text: 'No headline value prop in first 600 pixels', tone: 'poor' },
      { text: 'No security certifications visible on landing', tone: 'poor' },
      { text: '"Contact us" CTA below fold on desktop', tone: 'warn' },
    ],
    detail:
      'Your homepage is the first thing 84% of buyers see. It needs to answer "what makes this DC different" in under 5 seconds. Right now it doesn\'t.',
    deepFindings: [
      {
        title: 'No clear value prop above the fold',
        severity: 'high',
        body: 'Your hero section says "Welcome to gigas". A buyer doesn\'t know what you do, who you serve, or why to pick you over Equinix. Equinix and Data4 lead with concrete operator-specific value props.',
        fix: '1 headline rewrite',
        difficulty: 'Easy · 2 hours',
        annotation: 'top',
      },
      {
        title: 'Primary CTA below the third scroll',
        severity: 'high',
        body: 'Your "Contact us" button appears 1,840 pixels down on desktop. Industry benchmark: primary CTA visible without scrolling. Moving the CTA above the fold lifts conversion by 22–34% across DC operator A/B tests.',
        fix: 'Layout reorder',
        difficulty: 'Easy · 4 hours',
        annotation: 'bottom',
      },
      {
        title: 'No security or compliance icons visible',
        severity: 'medium',
        body: 'SOC 2, ISO 27001, and other certifications missing from the homepage. Operators with visible compliance badges convert at 1.8× the rate of those without.',
        fix: 'Add badge strip',
        difficulty: 'Easy · 1 hour',
        annotation: null,
      },
    ],
  },
  {
    key: 'locations',
    num: '02',
    name: 'Location pages',
    score: 71,
    tone: 'good',
    summary:
      'Per-site detail strong on Madrid facility but missing key signals across other locations.',
    findings: [],
    detail:
      'Strong page for Madrid, but other locations missing key signals like power capacity and cross-connect ecosystem.',
    deepFindings: [
      {
        title: 'Madrid page is exemplary — replicate elsewhere',
        severity: 'low',
        body: 'The Madrid page lists power, certifications, cross-connect partners. Lisbon and Barcelona pages stop at address. Bringing them to Madrid parity would close most of this gap.',
        fix: 'Content port',
        difficulty: 'Medium · 8 hours',
        annotation: null,
      },
    ],
  },
  {
    key: 'certifications',
    num: '03',
    name: 'Certifications',
    score: 52,
    tone: 'warn',
    summary: 'ISO 27001 visible but SOC 2 and PCI-DSS evidence not surfaced clearly.',
    findings: [],
    detail: 'ISO 27001 visible. SOC 2 mentioned but no evidence link. PCI-DSS not visible.',
  },
  {
    key: 'sustainability',
    num: '04',
    name: 'Sustainability / ESG',
    score: 61,
    tone: 'warn',
    summary: 'Green energy disclosed but PUE transparency missing.',
    findings: [],
    detail:
      'Green energy disclosed (100% renewable claim). PUE not published — major gap for enterprise buyers.',
  },
  {
    key: 'rfp',
    num: '05',
    name: 'RFP / Quote intake',
    score: 38,
    tone: 'poor',
    summary: 'Contact form has 11 required fields. Response-time promise not stated.',
    findings: [],
    detail:
      'Contact form has 11 required fields. No response-time promise. Cross-connect fees not surfaced in pricing.',
  },
  {
    key: 'directories',
    num: '06',
    name: 'Third-party directories',
    score: 44,
    tone: 'warn',
    summary: 'Listed on Baxtel but profile is stale. Missing from Cloudscene.',
    findings: [],
    detail: 'Listed on Baxtel — last updated 14 months ago. Not on Cloudscene. Partial DataCenterMap entry.',
  },
  {
    key: 'seo',
    num: '07',
    name: 'Organic Search',
    score: 22,
    tone: 'poor',
    summary:
      'Not ranking for "colocation Madrid" or "data center Madrid" in top 20. Local SEO foundations missing.',
    findings: [
      { text: '"colocation Madrid" — page 4 of Google', tone: 'poor' },
      { text: 'No location-specific landing page indexed', tone: 'poor' },
      { text: 'Missing schema.org LocalBusiness markup', tone: 'warn' },
    ],
    detail:
      'Page 4 for "colocation Madrid". Page 3 for "data center Madrid". Schema.org LocalBusiness markup missing.',
  },
  {
    key: 'ai',
    num: '08',
    name: 'AI Citation',
    score: 8,
    tone: 'poor',
    summary:
      'Not cited by ChatGPT or Perplexity for buyer-intent queries. Missing from the new SEO surface.',
    findings: [
      { text: '0 mentions in ChatGPT "best colo Madrid" responses', tone: 'poor' },
      { text: '0 citations in Perplexity buyer queries', tone: 'poor' },
      { text: 'Equinix and Data4 dominate AI responses', tone: 'warn' },
    ],
    detail:
      'Zero citations in ChatGPT and Perplexity for buyer-intent queries. The fastest-growing SEO channel ignores you completely.',
  },
];

/* On the teaser, 3 surfaces are revealed and 5 are locked. */
export const TEASER_VISIBLE: SurfaceKey[] = ['homepage', 'seo', 'ai'];
export const TEASER_LOCKED: SurfaceKey[] = [
  'locations',
  'certifications',
  'sustainability',
  'rfp',
  'directories',
];

export const QUICK_WINS: QuickWin[] = [
  {
    num: '01',
    title: 'Add value proposition in the first 600 pixels of homepage',
    body: 'A clear one-sentence answer to "what makes your DC different" lifts homepage score by ~30 points. Easiest fix.',
    difficulty: '2 hrs',
    difficultyTone: 'easy',
    surface: 'Homepage',
  },
  {
    num: '02',
    title: 'Refresh your Baxtel listing with PUE and certifications',
    body: 'Your Baxtel profile was last updated 14 months ago. Refresh restores directory score by 25+ points.',
    difficulty: '30 min',
    difficultyTone: 'easy',
    surface: 'Directories',
  },
  {
    num: '03',
    title: 'Publish your PUE on the Sustainability page',
    body: 'Enterprise buyers filter on PUE. Public disclosure adds +18 to Sustainability score.',
    difficulty: '1 hr',
    difficultyTone: 'easy',
    surface: 'Sustainability',
  },
  {
    num: '04',
    title: 'Reduce RFP form to 5 required fields',
    body: 'Each field above 5 drops conversion by ~11%. You currently have 11 required fields.',
    difficulty: '6 hrs',
    difficultyTone: 'medium',
    surface: 'RFP intake',
  },
  {
    num: '05',
    title: 'Add Schema.org LocalBusiness markup to location pages',
    body: 'Unlocks rich snippets in Google. Median ranking position improves by 4 spots.',
    difficulty: '4 hrs',
    difficultyTone: 'medium',
    surface: 'Organic search',
  },
];

export const COMPETITORS: Competitor[] = [
  {
    initials: 'YOU',
    name: 'gigas.com',
    subtitle: 'Your data center',
    score: 34,
    tone: 'poor',
  },
  {
    initials: 'EQ',
    name: 'Equinix Madrid',
    subtitle: 'Baseline · hyperscale operator',
    score: 78,
    tone: 'good',
  },
  {
    initials: '●●',
    name: 'Competitor name hidden',
    subtitle: 'Regional peer · Madrid',
    score: 50,
    tone: 'good',
    locked: true,
  },
  {
    initials: '●●',
    name: 'Competitor name hidden',
    subtitle: 'Regional peer · Madrid',
    score: 50,
    tone: 'good',
    locked: true,
  },
];

export const RADAR_COMPETITORS: Competitor[] = [
  { initials: 'G', name: 'gigas.com', subtitle: 'You', score: 34, tone: 'poor' },
  { initials: 'D4', name: 'Data4 Madrid', subtitle: 'Same-city peer', score: 71, tone: 'good' },
  { initials: 'IX', name: 'Interxion Madrid', subtitle: 'Same-city peer', score: 62, tone: 'warn' },
  { initials: 'EQ', name: 'Equinix Madrid', subtitle: 'Best-in-class baseline', score: 82, tone: 'baseline' },
];

export const REVENUE = {
  total: 127400,
  rackCapacity: 180,
  mrcPerRack: 850,
  occupancy: '78%',
  upliftPct: '+8.7%',
  note: 'Based on industry benchmarks (CBRE Q1 2026) and your detected site footprint. Refine in your dashboard with your real occupancy data.',
};

export function surface(key: SurfaceKey): Surface {
  const s = SURFACES.find((x) => x.key === key);
  if (!s) throw new Error(`Unknown surface: ${key}`);
  return s;
}
