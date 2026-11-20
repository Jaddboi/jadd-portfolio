export const profile = {
  name: 'Jadd Akkad',
  firstName: 'Jadd',
  username: 'jadd',
  hostname: 'portfolio',
  role: 'Full-stack developer',
  location: 'Toronto, ON',
  email: 'akkadjadd@gmail.com',
  status: 'Building StudyFlow, an AI-powered study platform',
  typing: ['Computer Science student @ UofT', 'Full-stack developer', 'AI enthusiast', 'Maths and statistics minors'],
  bio: [
    "I study at the University of Toronto, with a triple focus on Computer Science, Mathematics and Statistics. I'm most interested in artificial intelligence, and in using it to build software that takes on complex, real-world problems.",
    'Beyond the models themselves, my focus is full-stack development: building the whole product, from the database to the interface.',
  ],
  links: {
    github: 'https://github.com/Jaddboi',
    linkedin: 'https://www.linkedin.com/in/jadd-akkad',
    website: 'https://jaddboi.com',
  },
  resumePdf: `${import.meta.env.BASE_URL}Jadd_Akkad_Resume.pdf`,
}

// A project's `image` is a screenshot in public/screenshots/, pointed at through
// import.meta.env.BASE_URL so it still loads when the site is served from a
// sub-path. A project without one simply has no picture in its folder.
export const projects = [
  {
    slug: 'hush',
    name: 'Hush',
    tagline: 'Real-time chat for direct messages and private groups',
    year: 2026,
    description:
      'A focused real-time chat app for direct messages and private groups. Messages, typing indicators, online presence and read receipts arrive instantly over Socket.IO, and the Express server hosts the React app, so the whole thing ships as one Docker image.',
    highlights: [
      'Direct and group chats with text, image, video and voice messages',
      'Replies, reactions, editing, pinned messages and message search',
      'Friend requests, blocking, reporting and a moderation dashboard',
      'Clerk sign-in, kept in sync with the database through signed webhooks',
      'Automated backend and frontend tests for messaging, groups and privacy',
    ],
    stack: ['React 19', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'Zustand', 'Clerk', 'ImageKit', 'Docker'],
    live: '',
    source: 'https://github.com/Jaddboi/Hush',
    image: `${import.meta.env.BASE_URL}screenshots/hush.webp`,
  },
  {
    slug: 'portfolio',
    name: 'jadd@portfolio',
    tagline: 'The desktop you are looking at, built in React',
    year: 2026,
    description:
      'A portfolio that behaves like a Linux desktop. Windows drag, resize, minimise and stack; a dock launches apps; and the Files app, Terminal, Text Editor, Image Viewer and Document Viewer all read from one pretend filesystem built out of a single content file. The wallpaper is drawn in the browser from seeded noise, and every icon is SVG, so the only images the site ships are the project screenshots.',
    highlights: [
      'A window manager in one reducer: focus, stacking, minimise, maximise, drag and resize',
      'A terminal with 18 commands, tab completion, command history and aliases',
      'A pretend filesystem generated from data.js, shared by the desktop, Files and the terminal',
      'A contour-map wallpaper drawn on canvas from seeded noise and marching squares',
      'Light and dark themes, a phone layout, keyboard navigation and reduced-motion support',
    ],
    stack: ['React 19', 'Vite', 'JavaScript', 'CSS', 'Canvas', 'SVG'],
    live: 'https://jaddboi.com',
    source: 'https://github.com/Jaddboi/jadd-portfolio',
    image: `${import.meta.env.BASE_URL}screenshots/portfolio.webp`,
  },
  {
    slug: 'gambot',
    name: 'Gambot',
    tagline: 'A Discord bot for the UofT Marvel Rivals community',
    year: 2026,
    description:
      'A Discord bot that brings Marvel Rivals player stats into the server. Slash commands look up a player and reply with paginated embeds: career overview, combat, impact and hero proficiency, plus recent matches with a full scoreboard for both teams. Season and mode filters are validated against the API before any lookup, and fetched pages are reused instead of re-requested, so browsing a result costs no extra API credits.',
    highlights: [
      '/stats with season and mode filters, across four pages of career data',
      '/history with a text scoreboard per team: K/D/A, damage, healing and accuracy',
      'Paginated embeds that only their invoker can control, expiring after two minutes',
      'Caching, cooldowns and rate-limit handling around a credit-metered API',
      'Missing data shown as unavailable rather than zero, with 13 test files covering it',
    ],
    stack: ['Node.js', 'discord.js', 'JavaScript', 'RivalsIsland API'],
    live: '',
    source: 'https://github.com/Jaddboi/Gambot',
    image: '',
  },
]

export const skills = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'C', 'Java', 'HTML/CSS', 'Bash', 'R'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'Tailwind CSS', 'Socket.IO', 'discord.js'],
  },
  { category: 'Databases & Backend', items: ['PostgreSQL', 'MongoDB', 'Mongoose', 'Supabase', 'REST APIs'] },
  {
    category: 'Tools & Systems',
    items: [
      'Git/GitHub',
      'Docker',
      'Linux/Unix',
      'Windows',
      'macOS',
      'Cursor',
      'VS Code',
      'IntelliJ',
      'Microsoft Office',
      'Google Workspace',
      'Figma',
      'Canva',
    ],
  },
  {
    category: 'Core Concepts',
    items: [
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms',
      'MVC Architecture',
      'Unit Testing',
      'Agile/Scrum Development',
      'Prompt Engineering',
    ],
  },
  { category: 'Spoken Languages', items: ['English and Arabic (Fluent)', 'Spanish (Intermediate)'] },
]

// Each section of hobbies.txt. A string is a paragraph; an array is a list.
export const hobbies = [
  {
    heading: 'Sport',
    body: [
      'I played almost every sport my school offered, and played them competitively. At some point I was on the school team for one or more of swimming, basketball, soccer, track and field, rock climbing and cross country.',
      'However, I tore my ACL while playing basketball, so now I have been most into rock climbing.',
    ],
  },
  {
    heading: 'Learning random things',
    body: [
      'I pick up skills for no better reason than that they seemed cool. So far that includes:',
      [
        "Solving several kinds of Rubik's cube",
        'Magic',
        'Chess',
        'Lock picking',
        'Juggling',
        'Playing the violin',
        'Speed cup stacking and dice stacking',
        'Cardistry',
      ],
      'Currently I am learning how to play the guitar and ukulele.',
    ],
  },
  {
    heading: 'Gaming',
    body: [
      'I play both competitively and for fun. With friends it is usually "friend slop"/party games or something built on deductive reasoning, where arguing with each other is the whole point.',
      'On my own I enjoy story games like Cyberpunk 2077, Ghost of Tsushima, the Dying Light series, The Last of Us series, and the Subnautica series, among others.',
      'Another game I have enjoyed recently with or without friends was Civilization 6.',
      'Competitively, I am a retired professional Brawlhalla player with tournament earnings, and I now play on the University of Toronto Marvel Rivals main team.',
    ],
  },
]

// Mirrors Jadd_Akkad_Resume.pdf. Words in **double asterisks** are shown
// bold, as on the PDF.
export const resume = {
  education: [
    {
      school: 'University of Toronto',
      place: 'Toronto, ON',
      degree: '**Bachelor of Science in Computer Science, Mathematics, and Statistics**',
      dates: 'Present',
      coursework: [
        'Intro to AI',
        'Databases',
        'Data Structures & Algorithms',
        'Operating Systems',
        'Systems Programming',
        'Computer Organization',
        'Software Engineering',
        'Information Security',
        'Computational Complexity',
      ],
    },
  ],
  experience: [
    {
      org: 'Nirvo',
      role: 'Fullstack Developer Intern',
      dates: 'Jan. 2026 – Apr. 2026',
      points: [
        'Led development of a responsive **TypeScript, Next.js, and React.js** admin dashboard for user management, session administration, and analytics.',
        'Developed **17 FastAPI REST routes** to support administrative workflows and backend services.',
        '**Reduced admin-list rendering time by up to 97%** through pagination in controlled browser tests with 1,000 synthetic records.',
        '**Reduced database lookups by 99% (100 to 1)** using batch retrieval while preserving data accuracy.',
        '**Eliminated redundant API requests across 5 administrative actions** by updating frontend state without refetching full lists.',
        'Collaborated within an **Agile/Scrum** development team and refined responsive layouts and dashboard interactions.',
      ],
    },
  ],
  projects: [
    {
      name: 'Gambot – Marvel Rivals Discord Bot',
      subtitle: 'JavaScript, Node.js, discord.js, RivalsIsland API',
      dates: 'Oct. 2026 – Present',
      points: [
        'Developed a **Marvel Rivals Discord bot serving 358 daily active users**, providing player statistics and match history through interactive slash commands.',
        '**Enabled season and mode-specific performance tracking** by integrating the **RivalsIsland API** to retrieve player statistics and recent match results.',
        '**Simplified navigation of player statistics and match history** through paginated embeds, interactive scoreboards, and lazy loading.',
        '**Reduced redundant API requests** through in-memory caching while improving reliability with rate-limit handling, command cooldowns, and automated tests.',
      ],
    },
    {
      name: 'Connect Four AI Agent',
      subtitle: 'Python, Minimax, Alpha-Beta Pruning',
      dates: 'Oct. 2026',
      points: [
        'Developed a Python game-playing **AI agent** using **Minimax and Alpha-Beta Pruning** for a 6×7 board.',
        'Designed a **heuristic evaluation function** to prioritize strategic positions, winning **over 80% of simulated matches**.',
        'Implemented **dynamic move ordering and search-depth tuning** to improve pruning and real-time performance.',
      ],
    },
    {
      name: 'StudyFlow – AI Study Platform (In Progress)',
      subtitle: 'Next.js, React.js, Supabase (PostgreSQL), Gemini API',
      dates: 'Jul. 2026 – Present',
      points: [
        'Developing a **full-stack Next.js/React application** backed by **Supabase (PostgreSQL)** to manage coursework, assignments, calendars, and grades.',
        'Built a **semantic retrieval pipeline** for course PDFs using document extraction, text chunking, and **vector embeddings**.',
        'Integrated the **Gemini LLM API** to generate summaries and structured study notes from uploaded materials.',
        'Protected user data through **authentication, row-level security**, private storage, and ownership validation.',
        'Improved reliability of background processing with atomic job claims, persistent states, retries, and fallbacks, supported by **51 automated tests**.',
      ],
    },
  ],
  leadership: [
    {
      name: 'University of Toronto Marvel Rivals – Team & Community Leadership',
      dates: 'Present',
      points: [
        'Player and **backline in-game leader** for one of North America’s top collegiate Marvel Rivals teams, coordinating **strategy and team communication** under pressure.',
        '**Coach team members** on coordination and gameplay decisions, adapting feedback to different roles and playstyles.',
        'Serve as **community manager**, helping organize events and coordinate communication and participation among community members.',
      ],
    },
    {
      name: 'Coding Quest Competition – 1st Overall',
      dates: 'Oct. 2022',
      points: [
        '**Placed first** representing the International School of Kuala Lumpur; achieved multiple **top-10**, top-20, and top-30 global problem solves.',
      ],
    },
  ],
}
