// On-page CV: the full version (source: Google Doc "Kevin Nguyen CV 2026 (updated Dec 2026)").
// The PDF in public/ is the one-page cut ("Kevin Nguyen CV 2026 (one page)"). Phone number is left off the page on purpose.
export type CvEntry = {
  dates: string
  title: string
  org: string
  intro?: string
  points: string[]
  stack?: string
}

export const summary =
  "Software engineer with nearly three years' experience building full-stack internal tools, payment and scheduling integrations, and test automation for a digital health platform. I take problems from diagnosis to shipped fix and focus on measurable results for support, operations and finance teams. A confident communicator who works closely with non-technical stakeholders and enjoys a challenge."

export const experience: CvEntry[] = [
  {
    dates: 'Mar 2024 – Present',
    title: 'Software Engineer',
    org: 'OurRitual, London',
    intro:
      'Agile product team across internal tooling, billing and scheduling integrations, data and test automation for an online therapy platform.',
    points: [
      'Built a full-stack internal back office (Next.js, TypeScript, PostgreSQL) for concierge-led therapist matching, integrating Cal.com availability, replacing a yes/no availability check with a slot-based match score, and fixing the availability and capacity data feeding ~320 therapists.',
      'Shipped self-serve support actions in the back office (subscription cancellation, plan changes, session handoff) across Stripe, Cal.com, Zoom and Customer.io, taking engineering out of routine support requests and ending a manual database-fix pattern behind 5+ prior tickets.',
      "Automated cancellation of sessions falling inside a member's billing or scheduling pause (Python), with member notifications and correct pay and balance handling, eliminating a manual support task run on 100+ cases a month.",
      'Diagnosed and redesigned therapist compensation logic that wrongly applied a 1.25x overhead multiplier to one-off sessions, correcting overpayments of up to ~$288 per therapist per pay cycle.',
      'Traced a billing gap left between two data-migration backfill scripts and restored billing records for 114 sessions (Python, SQL).',
      'Rebuilt timezone matching to cover 12 US states that span two time zones and the full IANA set of ~400 zones, so new or renamed zones no longer need a code change.',
      "Led the rebuild of the support team's Retool admin hub over two phases (~35 shipped features) and built a case-management view and member timeline for matching specialists, replacing Notion and spreadsheet tracking.",
      'Developed Playwright test suites that run on every pull request and as daily production smoke tests, backed by a mock Stripe API so payment funnels can be tested in production without live charges.',
      'Built BigQuery-backed dashboards and an in-app analytics panel for therapists and supervisors, fixing data accuracy on 7 of 10 charts.',
    ],
    stack:
      'TypeScript, Next.js, React, Python, Django, PostgreSQL, SQL, Stripe, Retool, Playwright, GCP (BigQuery), Cal.com, Customer.io, AWS, Docker, MongoDB',
  },
  {
    dates: 'Oct 2023 – Feb 2024',
    title: 'Software Engineer (Digital Skills Bootcamp)',
    org: 'Just IT Training, London',
    points: ['Twelve-week intensive bootcamp covering the fundamentals of web and software development.'],
    stack: 'Python, JavaScript, MySQL, HTML5, CSS',
  },
  {
    dates: 'Jul 2022 – Apr 2023',
    title: 'Junior Software and Data Engineer',
    org: 'Sigma Labs, London',
    points: [
      'High-performance training programme in software and data engineering, coding individually and in agile teams.',
      'Delivered four industry-standard case studies spanning ETL, data analysis, machine learning, cloud and data visualisation.',
      'Covered Flask APIs, PostgreSQL, TDD, Kafka and Spark stream processing, Pandas, Dash and Plotly dashboards, NLP, Docker and AWS (EC2, Lambda).',
    ],
  },
]

export const education: CvEntry[] = [
  {
    dates: '2018 – 2021',
    title: 'BEng (Hons) Electrical and Electronic Engineering, 2:1',
    org: 'Brunel University London',
    points: [
      'Dissertation: deepfake detection with a convolutional neural network (TensorFlow, Python).',
      'Design of Intelligent Systems: neural network training and image processing.',
    ],
  },
  {
    dates: '2016 – 2018',
    title: 'A-levels: Mathematics (A), Chemistry (B), Physics (B)',
    org: 'Mossbourne Community Academy, London',
    points: [],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'Python', 'JavaScript', 'SQL', 'HTML/CSS'] },
  { group: 'Frameworks', items: ['React', 'Next.js', 'Django', 'Flask', 'Playwright'] },
  { group: 'Data', items: ['PostgreSQL', 'BigQuery', 'MongoDB', 'Kafka', 'Spark', 'Pandas'] },
  { group: 'Integrations & tools', items: ['Stripe', 'Cal.com', 'Customer.io', 'Zoom', 'Retool', 'Git'] },
  { group: 'Cloud', items: ['AWS', 'GCP', 'Docker'] },
]

export const achievements: string[] = [
  'Third place, regional Jack Petchey Speak Out Challenge',
  'Industrial Cadet scheme, Tata Consultancy Services',
  'Schroders business mentoring programme',
  'Bronze Duke of Edinburgh Award',
]
