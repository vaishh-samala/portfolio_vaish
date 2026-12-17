// `repoPublic: false` hides the GitHub link. Both of those URLs return a 404
// to visitors; make the repository public, then remove the flag.

/** Projects listed on the resume. */
export const dataProjects = [
  {
    title: 'Cloud Security Threat Predictor',
    year: '2025',
    desc: 'Finds unusual user behaviour with machine learning, rates each threat low, medium or high, and explains why it was flagged.',
    stack: ['Python', 'Flask', 'React', 'MySQL', 'Machine Learning'],
    github: 'https://github.com/vaishh-samala/AI-driven-Cloud-Security-Threat-Predictor',
    image: '/ai-cloud.png',
    bgColor: '#ffffff',
  },
  {
    title: 'RetailLens AI',
    year: '2026',
    desc: 'A sales dashboard for online stores. Upload a CSV to see revenue, orders and top products, with a written summary.',
    stack: ['React', 'TypeScript', 'Firebase', 'Recharts'],
    github: 'https://github.com/vaishh-samala/RetailLens-AI',
    visual: 'chart',
  },
  {
    title: 'Sales Data Pipeline',
    year: '2026',
    desc: 'Checks raw sales data, rejects bad or duplicate rows, and loads the rest into a database for SQL reports. Covered by automated tests.',
    stack: ['Python', 'SQL', 'SQLite', 'unittest'],
    github: 'https://github.com/vaishh-samala/sales-data-pipeline',
    visual: 'pipeline',
  },
]

export const webProjects = [
  {
    title: 'Lunévia',
    year: '2026',
    desc: 'A jewellery discovery app with Google sign-in and AI recommendations based on what each person likes.',
    stack: ['React', 'TanStack Start', 'PostgreSQL', 'Tailwind CSS'],
    github: 'https://github.com/vaishh-samala/Lunevia',
    repoPublic: false,
    image: '/lunevia.png',
    bgColor: '#fefaf5',
  },
  {
    title: 'Serenity Springs',
    year: '2025',
    desc: 'A mental wellness platform for video calls, therapy sessions and group therapy. Built in a team of three and tested with 10 to 15 users.',
    stack: ['React', 'Node.js', 'MySQL'],
    github: 'https://github.com/vaishh-samala/serenity-frontend',
    image: '/serenity.png',
    bgColor: '#000000',
  },
  {
    title: 'Assessment Platform',
    year: '2026',
    desc: 'An online test platform with timed assessments, question banks and automatic scoring.',
    stack: ['REST APIs'],
    github: 'https://github.com/nandu-99/assessment-platform',
    repoPublic: false,
    visual: 'quiz',
  },
  {
    title: 'Skyline Weather',
    year: '2025',
    desc: 'Search any city for live weather and a short forecast. The background changes to match the sky.',
    stack: ['JavaScript', 'CSS', 'Open-Meteo API'],
    github: 'https://github.com/vaishh-samala/skyline-weather',
    image: '/weather.png',
    bgColor: '#ffffff',
  },
  {
    title: 'Pinboard Todo',
    year: '2025',
    desc: 'A to-do list styled as a corkboard of sticky notes. Tasks stay saved in the browser.',
    stack: ['JavaScript', 'CSS', 'localStorage'],
    github: 'https://github.com/vaishh-samala/pinboard-todo',
    image: '/to-do.png',
    bgColor: '#ffffff',
  },
]
