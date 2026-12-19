export type Project = {
  name: string
  pitch: string
  details: string[]
  stack: string[]
  image?: string
  links: { label: string; href: string }[]
  note?: string
}

// To add a project, add one entry here. Order = display order.
export const projects: Project[] = [
  {
    name: 'Flight Information Checker',
    pitch: 'Live departures from any airport in the world, with the weather at each destination.',
    details: [
      'A Python backend combines a flight API and a weather API into one API of its own.',
      'The frontend lets you search any airport and returns a table of departures, delays and destination weather.',
    ],
    stack: ['Python', 'JavaScript', 'REST APIs', 'Render', 'GitHub Pages'],
    image: 'images/flight-checker.png',
    links: [
      { label: 'Live site', href: 'https://kev129.github.io/airport_api_frontend/' },
      { label: 'Frontend code', href: 'https://github.com/kev129/airport_api_frontend' },
      { label: 'Backend code', href: 'https://github.com/kev129/airport_api_backend' },
    ],
    note: 'The backend runs on a free tier that sleeps when idle, so the first search can take up to a minute.',
  },
  {
    name: 'Deepfake Detection',
    pitch: 'A convolutional neural network that estimates the probability an image is a deepfake.',
    details: [
      'Final-year dissertation: implemented CNN models from the research literature in TensorFlow, reaching 77% accuracy.',
      'Tuning the model’s parameters raised accuracy by 14 points to 91%.',
    ],
    stack: ['Python', 'TensorFlow', 'Pandas', 'Matplotlib'],
    image: 'images/deepfake.png',
    links: [{ label: 'Code', href: 'https://github.com/kev129/deepfakeapp' }],
  },
  {
    name: 'Deleton',
    pitch: 'A cloud ETL pipeline that turns live bike-ride data into dashboards, reports and an API.',
    details: [
      'Streamed live ride data from Kafka, then cleaned it and loaded it into Aurora on AWS.',
      'Delivered a live dashboard, an API for historical rides and users, and automated 12- and 24-hour reports.',
    ],
    stack: ['Python', 'Kafka', 'AWS (EC2, Lambda, SES, Aurora)', 'SQLAlchemy', 'Dash', 'Plotly'],
    links: [{ label: 'Code', href: 'https://github.com/kev129/deleton' }],
  },
]
