// On-page CV. Mirrors public/kevin-nguyen-cv.pdf; phone number and address are left off on purpose.
export type CvEntry = {
  dates: string
  title: string
  org: string
  points: string[]
}

export const experience: CvEntry[] = [
  {
    dates: 'Feb 2023 – May 2023',
    title: 'Coding Coach Assistant',
    org: 'Sigma Labs, London',
    points: [
      'Reviewed every student’s pull requests on GitHub, enforcing clean-code practices.',
      'Tracked student progress on weekly coding projects by reading and running their code.',
      'Verified quiz answers and final scores.',
    ],
  },
]

export const education: CvEntry[] = [
  {
    dates: 'Oct 2023 – Jan 2024',
    title: 'Digital Skills Bootcamp: Software Development',
    org: 'Just IT Training, London',
    points: ['Twelve-week intensive covering JavaScript, Python, HTML5, CSS and MySQL.'],
  },
  {
    dates: 'Jul 2022 – Dec 2022',
    title: 'Software & Data Engineering Programme',
    org: 'Sigma Labs, London',
    points: [
      'Coding: Python, JavaScript, OOP, clean code, TDD, Git.',
      'Backend: Flask, PostgreSQL, SQLite, 3NF, API development, security fundamentals.',
      'Data: Pandas, Kafka, Spark, ETL pipelines, stream processing; Dash, Plotly, Tableau.',
      'Cloud: Docker, AWS (EC2, Lambda). Four industry case studies in agile teams.',
    ],
  },
  {
    dates: 'Sep 2018 – Jun 2021',
    title: 'BEng (Hons) Electrical and Electronic Engineering, 2:1',
    org: 'Brunel University London',
    points: [
      'Final-year project: deepfake detection with a convolutional neural network (TensorFlow), 91% accuracy.',
      'Modules: Advanced Electronics, Embedded Systems, Design of Intelligent Systems, Digital Communication Systems.',
    ],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'SQL', 'HTML/CSS', 'C++'] },
  { group: 'Data', items: ['Pandas', 'Kafka', 'Spark', 'ETL', 'TensorFlow', 'Dash', 'Plotly'] },
  { group: 'Backend & cloud', items: ['Flask', 'PostgreSQL', 'REST APIs', 'Docker', 'AWS'] },
  { group: 'Practices', items: ['Agile', 'TDD', 'Code review', '3NF data modelling'] },
]
