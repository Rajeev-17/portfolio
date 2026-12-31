/**
 * EVERYTHING PERSONAL ON THE SITE LIVES IN THIS FILE.
 *
 * Search for "PLACEHOLDER" to find what your resume did not cover.
 * Images live in /public/images: replace a file, keep its name, and it updates.
 */
import type { Article, Book, Project, Prototype, Social, TimelineRow, UseSection, WorkRow } from './types'

export const profile = {
  name: 'Rajeev Singh',
  title: 'MERN Stack Developer and AI Builder',
  description:
    'Rajeev Singh is a full-stack developer and B.Tech student who builds products with the MERN stack and AI.',
  location: 'India',
  email: 'rajeevsingh6994@gmail.com',
  /** File in /public. The download button points here. */
  resume: '/Rajeev-Singh-Resume.pdf',
  // Square images: avatar is the round header photo, portrait is the large one on About.
  avatar: '/images/avatar.jpg',
  portrait: '/images/portrait.jpg',
  footerNote: 'Built with React, GSAP and Three.js.',
}

/** An entry with an empty url is not shown. */
export const socials: Social[] = [
  { kind: 'x', label: 'Follow on X', url: '' }, // PLACEHOLDER: not on resume
  { kind: 'instagram', label: 'Follow on Instagram', url: '' }, // PLACEHOLDER: not on resume
  { kind: 'github', label: 'Follow on GitHub', url: 'https://github.com/Rajeev-17' },
  { kind: 'linkedin', label: 'Follow on LinkedIn', url: 'https://www.linkedin.com/in/rajeev17' },
]

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/projects' },
  { label: 'Prototypes', to: '/prototypes' },
  { label: 'Articles', to: '/articles' },
  { label: 'Uses', to: '/uses' },
]

export const home = {
  /** Typed one after another in the hero, then settles on the first. */
  greetings: ['Hi!', 'Hola!', 'Bonjour!', '你好!', 'こんにちは!', 'नमस्ते!'],
  intro: [
    "I'm a full-stack developer and B.Tech student based in India. I build products with the MERN stack and AI: React and Node.js apps, the REST APIs behind them, and the LLM tools that plug into both.",
    "Right now I'm working on Codemon, one interface for local and free LLMs; Tosa, a full-stack component library; Versatile, an AI website generator; and Term, a Linux-style terminal with an AI agent for Windows.",
    "Outside of my own projects, I serve as Vice President of the Technovate Coding Club at Sunder Deep Engineering College and took 3rd place at Hack With Uttar Pradesh, a national-level hackathon.",
  ],
}

export const workCard = {
  title: 'Work',
  note: '2023 to 2027',
  rows: [
    { title: 'Technovate Coding Club', role: 'Vice President', note: 'Leadership', dates: '2023 to 2027', initials: 'TC', color: '#0f766e' },
    { title: 'Codemon', role: 'Local and free LLM API', note: 'AI', dates: 'Current', initials: 'C', color: '#4d7c0f' },
    { title: 'Tosa', role: 'Full-stack component library', note: 'Full stack', dates: 'Current', initials: 'T', color: '#c2410c' },
    { title: 'Versatile', role: 'AI website generator', note: 'AI', dates: 'Current', initials: 'V', color: '#be185d' },
    { title: 'Term', role: 'AI terminal for Windows', note: 'Tools', dates: 'Current', initials: '>_', color: '#27272a' },
    { title: 'Sunder Deep Engineering College', role: 'B.Tech', note: 'Education', dates: '2023 to 2027', initials: 'SD', color: '#1d4ed8' },
  ] satisfies WorkRow[],
}

// PLACEHOLDER: illustrations. Replace with five personal photos (portrait, about 900x1000).
export const photos = [1, 2, 3, 4, 5].map((n) => `/images/photo-${n}.jpg`)
/** Which photo starts in the middle (0 = first). */
export const photoStart = 2

export const about = {
  greeting: 'Hey!',
  paragraphs: [
    "I'm Rajeev, a full-stack developer and B.Tech student at Sunder Deep Engineering College. I build products with the MERN stack and AI, and I care about the whole path: the React interface someone touches, the Node.js and Express API behind it, and the MongoDB data underneath.",
    'A lot of my work sits where web apps meet AI. I integrate LLMs, use the Hugging Face Inference API and other AI APIs, and work with computer-vision models. The question I keep returning to is how to make those tools simple to reach for.',
    'That question runs through my current projects. Codemon puts local and free hosted models behind a single interface. Tosa packages frontend, backend, AI and security components so developers can assemble full-stack apps faster. Versatile turns a simple prompt into a complete website. Term brings a Linux-style terminal to Windows, with an agent that runs tasks from plain-language requests.',
    'At college I serve as Vice President of the Technovate Coding Club. I also took 3rd place at Hack With Uttar Pradesh, a national-level hackathon at Chandigarh University, Lucknow.',
    'If any of this sounds like the kind of work you would want to talk about, my inbox is open.',
  ],
  timelineTitle: "What I've done",
}

export const timeline: TimelineRow[] = [
  {
    title: 'Technovate Coding Club',
    role: 'Vice President',
    dates: '2023 to 2027',
    summary: 'Vice President of the coding club at Sunder Deep Engineering College.',
  },
  {
    title: 'Independent projects',
    role: 'Full-stack and AI developer',
    dates: 'Current',
    summary: 'Four products that put AI and full-stack tooling within easier reach.',
    points: [
      { link: { label: 'Codemon', to: '/projects/codemon' }, text: ': one interface for any LLM, local or free hosted.' },
      { link: { label: 'Tosa', to: '/projects/tosa' }, text: ': reusable frontend, backend, AI and security components.' },
      { link: { label: 'Versatile', to: '/projects/versatile' }, text: ': a complete website from a simple prompt.' },
      { link: { label: 'Term', to: '/projects/term' }, text: ': a Linux-style terminal for Windows with an AI agent.' },
    ],
  },
  {
    title: 'Hack With Uttar Pradesh',
    role: '3rd Place',
    dates: 'National-level hackathon',
    summary: 'Placed 3rd at a national-level hackathon held at Chandigarh University, Lucknow.',
  },
  {
    title: 'Sunder Deep Engineering College',
    role: 'Bachelor of Technology (B.Tech)',
    dates: '2023 to 2027',
    summary: 'Relevant areas: Web Development, Software Engineering, Database Management, Data Structures & Algorithms.',
  },
]

export const work = {
  title: 'Selected work',
  intro: 'Four products I am building around AI and full-stack development. Each one takes something that usually needs setup, accounts or boilerplate, and makes it simple.',
  filters: ['All', 'AI', 'Full stack', 'Developer tools'],
}

export const projects: Project[] = [
  {
    slug: 'codemon',
    name: 'Codemon',
    description: 'One API and interface for free local LLMs and free Modal models, so any model plugs into the same workflow.',
    tagline: 'An API and interface for free local LLMs and free Modal models',
    domains: ['AI', 'Developer tools'],
    label: 'Personal project',
    status: 'Current',
    tags: ['LLM integration', 'API design', 'Local models', 'Modal'],
    thumbnail: '/images/codemon.jpg',
    tint: '#84cc16',
    github: '', // PLACEHOLDER: repository URL
    live: '', // PLACEHOLDER: live demo URL
    // PLACEHOLDER: based only on your resume. Add screenshots, numbers and lessons learned.
    body: [
      { type: 'h3', text: 'What it is' },
      { type: 'p', text: 'Codemon is a single interface for working with any LLM, whether it runs on your own machine or on a free hosted service.' },
      { type: 'h3', text: 'How it works' },
      { type: 'p', text: 'It is designed as an API layer. Local models and free Modal models sit behind the same surface, so they plug into one workflow and the rest of your code does not need to know which one is answering.' },
      { type: 'h3', text: 'What it covers' },
      { type: 'ul', items: ['One interface for every model, local or free hosted.', 'An API layer that other tools can call.', 'A single workflow for both kinds of model.'] },
    ],
  },
  {
    slug: 'tosa',
    name: 'Tosa',
    description: 'A full-stack component library: reusable frontend, backend, AI and security components for developers.',
    tagline: 'A full-stack component library, from frontend and backend to AI and security',
    domains: ['Full stack', 'Developer tools', 'AI'],
    label: 'Personal project',
    status: 'Current',
    tags: ['Frontend', 'Backend', 'AI', 'Security'],
    thumbnail: '/images/tosa.jpg',
    tint: '#f97316',
    github: '', // PLACEHOLDER: repository URL
    live: '', // PLACEHOLDER: live demo URL
    // PLACEHOLDER: based only on your resume. Add screenshots, numbers and lessons learned.
    body: [
      { type: 'h3', text: 'What it is' },
      { type: 'p', text: 'Most component libraries stop at the interface. Tosa covers the full stack: frontend, backend, AI and security components that are made to be reused.' },
      { type: 'h3', text: 'How it works' },
      { type: 'p', text: 'The components are packaged so developers can assemble a full-stack app from ready parts instead of writing the same foundations again.' },
      { type: 'h3', text: 'What it covers' },
      { type: 'ul', items: ['Frontend components for the interface.', 'Backend components for the server side.', 'AI components for model-powered features.', 'Security components for the parts that have to be right.'] },
    ],
  },
  {
    slug: 'versatile',
    name: 'Versatile',
    description: 'An AI website generator and a free alternative to Lovable. Describe a site in a prompt, get the complete website.',
    tagline: 'An AI website generator, and a free alternative to Lovable',
    domains: ['AI', 'Full stack'],
    label: 'Personal project',
    status: 'Current',
    tags: ['Generative AI', 'Prompt to site', 'Free to use'],
    thumbnail: '/images/versatile.jpg',
    tint: '#ec4899',
    github: '', // PLACEHOLDER: repository URL
    live: '', // PLACEHOLDER: live demo URL
    // PLACEHOLDER: based only on your resume. Add screenshots, numbers and lessons learned.
    body: [
      { type: 'h3', text: 'What it is' },
      { type: 'p', text: 'Versatile generates a complete website from a simple prompt. It is free to use, as an alternative to Lovable.' },
      { type: 'h3', text: 'The focus' },
      { type: 'p', text: 'The product stays on one job: going from prompt to site with as little in between as possible. You describe what you want in plain words, and the output is a whole website.' },
      { type: 'h3', text: 'What it covers' },
      { type: 'ul', items: ['A complete website from one prompt.', 'Free to use.', 'Simple prompt-to-site creation.'] },
    ],
  },
  {
    slug: 'term',
    name: 'Term',
    description: 'A Linux-based terminal for Windows with an AI agent that runs terminal tasks from natural-language requests.',
    tagline: 'A Linux-based terminal with an AI agent, for Windows',
    domains: ['AI', 'Developer tools'],
    label: 'Personal project',
    status: 'Current',
    tags: ['AI agent', 'Terminal', 'Linux', 'Windows'],
    thumbnail: '/images/term.jpg',
    tint: '#22d3ee',
    github: '', // PLACEHOLDER: repository URL
    live: '', // PLACEHOLDER: live demo URL
    // PLACEHOLDER: based only on your resume. Add screenshots, numbers and lessons learned.
    body: [
      { type: 'h3', text: 'What it is' },
      { type: 'p', text: 'Term brings a Linux-style terminal to Windows, with an AI agent built in.' },
      { type: 'h3', text: 'How it works' },
      { type: 'p', text: 'You can type commands as usual, or say what you want in natural language and let the agent run the terminal task for you.' },
      { type: 'h3', text: 'What it covers' },
      { type: 'ul', items: ['A Linux-style terminal on Windows.', 'An AI agent inside the terminal.', 'Terminal tasks from natural-language requests.'] },
    ],
  },
]

export const prototypesPage = {
  title: 'Prototypes',
  intro: 'Short motion studies of the ideas behind my projects. Each one tests a single question: can a few seconds of movement explain what the product does?',
}

// PLACEHOLDER: these are illustrations, not product recordings. Add a youtubeId to show a real demo.
export const prototypes: Prototype[] = [
  { title: 'One interface, any model', description: 'A request enters Codemon and is answered by a local model, then by a free hosted one. The path in stays the same while the model behind it changes.', scene: 'router', youtubeId: '' },
  { title: 'Assembling an app from parts', description: 'Tosa’s four kinds of component, frontend, backend, AI and security, drop into place and lock together. The stagger makes each part readable before the whole appears.', scene: 'components', youtubeId: '' },
  { title: 'From prompt to page', description: 'A prompt is typed, then a site builds itself from top to bottom. The order follows how a page is read, so the result feels composed instead of loaded.', scene: 'prompt', youtubeId: '' },
  { title: 'Plain language in the terminal', description: 'A request in plain words becomes a command, then output. A short pause before the command shows the moment the agent takes over.', scene: 'terminal', youtubeId: '' },
]

export const articlesPage = {
  title: 'On Full Stack, AI and Building',
  intro: 'Notes on building with the MERN stack and AI, collected in chronological order.',
}

// PLACEHOLDER: drafted for you, since your resume lists no articles. Rewrite in your own words before publishing.
export const articles: Article[] = [
  {
    slug: 'one-interface-for-every-model',
    title: 'One interface for every model',
    date: '2026-12-31',
    description: 'Local and hosted models differ in almost every practical detail. Why Codemon treats that as an API design problem.',
    body: [
      { type: 'p', text: 'Every model comes with its own way in. One runs on your machine, another sits behind a hosted endpoint, and each expects a slightly different request. Try a third and you are rewriting code that had nothing to do with your idea.' },
      { type: 'h2', text: 'Put the difference in one place' },
      { type: 'p', text: 'Codemon is built as an API layer. Your app talks to one interface, and the layer deals with whichever model is behind it. The differences do not vanish. They just stop spreading through the codebase.' },
      { type: 'h2', text: 'Why free matters' },
      { type: 'p', text: 'Local models and free hosted models lower the cost of trying things. When switching is cheap too, you can pick a model because it suits the task and not because it is the one already wired in.' },
    ],
  },
  {
    slug: 'components-past-the-frontend',
    title: 'Components should not stop at the frontend',
    date: '2026-12-30',
    description: 'We reuse buttons without thinking, then write the backend from scratch again. The idea behind Tosa.',
    body: [
      { type: 'p', text: 'Reuse is normal in the interface. Nobody writes a new dropdown for each project. Further down the stack the habit fades, and the same server code gets written again and again.' },
      { type: 'h2', text: 'The same idea, further down' },
      { type: 'p', text: 'Tosa applies the component idea to four areas: frontend, backend, AI and security. Each part is packaged for reuse, so an app can be assembled before it has to be customised.' },
      { type: 'h2', text: 'What a good part looks like' },
      { type: 'ul', items: ['It does one job.', 'It can be read in one sitting.', 'It can be replaced without touching its neighbours.'] },
    ],
  },
  {
    slug: 'a-terminal-that-understands-you',
    title: 'A terminal that understands you',
    date: '2026-12-29',
    description: 'The command line is powerful and hard to remember. What changes when you can simply say what you want.',
    body: [
      { type: 'p', text: 'A terminal can do nearly anything, provided you remember how to ask. Most people know a dozen commands well and look up the rest.' },
      { type: 'h2', text: 'Say it, then see it' },
      { type: 'p', text: 'Term adds an AI agent to a Linux-style terminal on Windows. You describe the task in plain language and the agent runs it. The terminal is still there, so nothing you already know goes to waste.' },
      { type: 'quote', text: 'The best shortcut is the one you do not have to memorise.' },
    ],
  },
]

export const usesPage = {
  title: 'Tools I use, languages I write, and the stack I build with.',
  intro: 'The software and services behind my projects, from the editor I write in to the APIs that bring the AI. Everything here comes straight from my resume.',
  libraryTitle: 'Library',
  libraryIntro: 'My skills as a shelf, stacked from shortest to tallest. Hover a spine to see its cover, or click it to open the docs.',
}

export const uses: UseSection[] = [
  {
    title: 'Workstation',
    items: [
      { name: 'VS Code', text: 'The editor I write my code in.', url: 'https://code.visualstudio.com' },
      { name: 'Git', text: 'Version control for every project, however small.', url: 'https://git-scm.com' },
      { name: 'GitHub', text: 'Where my code lives.', url: 'https://github.com' },
      { name: 'Postman', text: 'For trying out and checking REST APIs before a frontend depends on them.', url: 'https://www.postman.com' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React.js', text: 'The library I build interfaces with.', url: 'https://react.dev' },
      { name: 'Vite', text: 'The dev server and build tool. It runs this site too.', url: 'https://vite.dev' },
      { name: 'Tailwind CSS', text: 'Utility classes for responsive UI, written next to the markup.', url: 'https://tailwindcss.com' },
      { name: 'Framer Motion', text: 'Animation for React interfaces.', url: 'https://motion.dev' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', text: 'JavaScript on the server.', url: 'https://nodejs.org' },
      { name: 'Express.js', text: 'The layer I design REST APIs with.', url: 'https://expressjs.com' },
      { name: 'MongoDB Atlas', text: 'Hosted MongoDB, the database in my MERN stack.', url: 'https://www.mongodb.com/atlas' },
      { name: 'Cloudinary', text: 'Storage and delivery for images and media.', url: 'https://cloudinary.com' },
    ],
  },
  {
    title: 'AI',
    items: [
      { name: 'Hugging Face Inference API', text: 'A single door to a large catalogue of open models.', url: 'https://huggingface.co/docs/inference-providers' },
      { name: 'LLM and AI APIs', text: 'Language models and AI services, integrated into full-stack apps.' },
      { name: 'Computer-vision models', text: 'For features that need to understand images.' },
    ],
  },
]

/** Every skill on the resume becomes a book in the 3D stack on the Uses page. */
export const library: Book[] = [
  { title: 'JavaScript', author: 'Language', url: 'https://developer.mozilla.org/docs/Web/JavaScript', cover: '#f2cf2b', ink: '#1c1c1c' },
  { title: 'HTML5', author: 'Language', url: 'https://developer.mozilla.org/docs/Web/HTML', cover: '#d9482b', ink: '#fbf3e4' },
  { title: 'CSS3', author: 'Language', url: 'https://developer.mozilla.org/docs/Web/CSS', cover: '#2d5fb8', ink: '#ffffff' },
  { title: 'Java', author: 'Language', url: 'https://dev.java', cover: '#f1ece1', ink: '#b8322a', accent: '#1f4f7d', accentInk: '#ffffff' },
  { title: 'C++', author: 'Language', url: 'https://isocpp.org', cover: '#1f3f8f', ink: '#e8efff' },
  { title: 'React.js', author: 'Frontend', url: 'https://react.dev', cover: '#1b2430', ink: '#61dafb' },
  { title: 'Vite', author: 'Frontend', url: 'https://vite.dev', cover: '#5a3fb0', ink: '#ffd84d' },
  { title: 'Tailwind CSS', author: 'Frontend', url: 'https://tailwindcss.com', cover: '#0f5e78', ink: '#d8f6ff' },
  { title: 'Framer Motion', author: 'Frontend', url: 'https://motion.dev', cover: '#ef3f7f', ink: '#ffffff', accent: '#f7d154', accentInk: '#1c1c1c' },
  { title: 'Responsive UI', author: 'Frontend', url: 'https://web.dev/learn/design', cover: '#dcd2bf', ink: '#3a2e5c' },
  { title: 'Node.js', author: 'Backend', url: 'https://nodejs.org/docs', cover: '#2f6b3a', ink: '#e8f6df' },
  { title: 'Express.js', author: 'Backend', url: 'https://expressjs.com', cover: '#f3f2ee', ink: '#1c1c1c', accent: '#8a8d92', accentInk: '#ffffff' },
  { title: 'REST API Design', author: 'Backend', url: 'https://developer.mozilla.org/docs/Web/HTTP', cover: '#e3782c', ink: '#1f1f1f' },
  { title: 'MongoDB', author: 'Database', url: 'https://www.mongodb.com/docs', cover: '#12372f', ink: '#5fe08a' },
  { title: 'MongoDB Atlas', author: 'Database', url: 'https://www.mongodb.com/docs/atlas', cover: '#c7d8c4', ink: '#1d3b2a', accent: '#1d3b2a', accentInk: '#c7d8c4' },
  { title: 'Cloudinary', author: 'Media', url: 'https://cloudinary.com/documentation', cover: '#3448c5', ink: '#ffffff' },
  { title: 'Hugging Face Inference API', author: 'AI', url: 'https://huggingface.co/docs/inference-providers', cover: '#ffd23f', ink: '#1a1a1a' },
  { title: 'LLM Integration', author: 'AI', url: 'https://huggingface.co/learn/llm-course', cover: '#1e1e20', ink: '#d9b870' },
  { title: 'AI API Integration', author: 'AI', url: 'https://huggingface.co/docs', cover: '#6f1d1b', ink: '#efe6d2' },
  { title: 'Computer Vision Models', author: 'AI', url: 'https://huggingface.co/learn/computer-vision-course', cover: '#0f5e63', ink: '#f4f1ea' },
  { title: 'Generative AI Concepts', author: 'AI', url: 'https://huggingface.co/learn', cover: '#4a2a78', ink: '#f2cf3a' },
  { title: 'Git', author: 'Tools', url: 'https://git-scm.com/doc', cover: '#e24a33', ink: '#fdf6e3' },
  { title: 'GitHub', author: 'Tools', url: 'https://docs.github.com', cover: '#262a33', ink: '#ffffff', accent: '#8f2d24', accentInk: '#ffffff' },
  { title: 'VS Code', author: 'Tools', url: 'https://code.visualstudio.com/docs', cover: '#2f86c9', ink: '#ffffff' },
  { title: 'Postman', author: 'Tools', url: 'https://learning.postman.com', cover: '#f2a7a0', ink: '#2a2233' },
  { title: 'Data Structures & Algorithms', author: 'Computer science', url: 'https://visualgo.net', cover: '#4c5f7d', ink: '#e6e9ef' },
  { title: 'Database Management', author: 'Computer science', url: 'https://www.mongodb.com/resources/basics/databases', cover: '#e3eef2', ink: '#2c3e5c' },
  { title: 'Software Engineering', author: 'Computer science', url: 'https://roadmap.sh/full-stack', cover: '#3b2e28', ink: '#efe7da' },
]
