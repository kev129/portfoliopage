// On-page CV. Mirrors public/kevin-nguyen-cv-2026.pdf (source: "Kevin Nguyen Sigma CV 2026").
// Phone number is left off the page on purpose.
export type CvEntry = {
  dates: string
  title: string
  org: string
  points: string[]
  stack?: string
}

export const experience: CvEntry[] = [
  {
    dates: 'Mar 2024 – Present',
    title: 'Software Engineer',
    org: 'OurRitual, London',
    points: [
      'Work in an agile team across data, automation and internal tooling to improve product reliability and team efficiency.',
      'Built a full-stack internal back-office tool (Next.js, TypeScript, PostgreSQL) for concierge-led therapist matching, integrating Cal.com availability and automating assignment workflows.',
      'Developed and maintain Playwright test suites that run on every pull request and as daily production smoke tests across key user journeys.',
      'Built interactive data visualisations on BigQuery so teams can make data-driven decisions.',
      'Designed Retool interfaces that streamline product and support workflows.',
    ],
    stack: 'Python, Django, TypeScript, React, AWS, GCP (BigQuery), Docker, PostgreSQL, MongoDB',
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
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML/CSS'] },
  { group: 'Frameworks', items: ['React', 'Next.js', 'Django', 'Flask', 'Playwright'] },
  { group: 'Data', items: ['BigQuery', 'PostgreSQL', 'MongoDB', 'Kafka', 'Spark', 'Pandas', 'TensorFlow'] },
  { group: 'Cloud & tools', items: ['AWS', 'GCP', 'Docker', 'Retool', 'Git'] },
]

export const achievements: string[] = [
  'Third place, regional Jack Petchey Speak Out Challenge',
  'Industrial Cadet scheme, Tata Consultancy Services',
  'Schroders business mentoring programme',
  'Bronze Duke of Edinburgh Award',
]
