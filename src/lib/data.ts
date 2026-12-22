import heroImage from '@/assets/hero.jpg';
import project1 from '@/assets/project1.png';
import project2 from '@/assets/project2.png';
import project3 from '@/assets/project3.png';
import project4 from '@/assets/project4.png';
import project5 from '@/assets/project5.png';
import project6 from '@/assets/project6.png';
import gallery1 from '@/assets/gallery1.jpg';
import gallery2 from '@/assets/gallery2.png';
import gallery3 from '@/assets/gallery3.jpg';
import gallery4 from '@/assets/gallery4.jpeg';
import gallery5 from '@/assets/gallery5.jpg';
import gallery6 from '@/assets/gallery6.jpg';
import gallery7 from '@/assets/gallery7.png';

export interface Project {
  id: string;
  title: string;
  category: 'Full Stack' | 'Web3 & P2P' | 'Community Platform' | 'Client Work';
  description: string;
  fullDescription: string;
  technologies: string[];
  image: string;
  link: string;
  github?: string;
  featured?: boolean;
  highlights: string[];
}

export interface Talk {
  id: string;
  title: string;
  type: 'Keynote' | 'Technical Talk' | 'Workshop' | 'Panel';
  venue: string;
  location: string;
  year: string;
  audience: string;
  image: string;
  link: string;
  description: string;
}

export interface Article {
  id: string;
  title: string;
  platform: 'Hashnode' | 'Dev.to' | 'Substack' | 'Medium';
  date: string;
  reads: string;
  image: string;
  link: string;
  summary: string;
  tags: string[];
}

export interface Community {
  id: string;
  name: string;
  role: string;
  organization: string;
  description: string;
  highlights: string[];
  impact: string;
  image: string;
  link?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: 'Co-founder' | 'Full-time' | 'Part-time' | 'Volunteer';
  description: string;
  achievements: string[];
  skills: string[];
  companyUrl?: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  details: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Laniyan Abdul-Qawi",
  fullName: "Laniyan Abdul-Qawi Oladotun",
  handle: "devdotun",
  alias: "DevDotun",
  tagline: "Developer Advocate",
  headline: "I build tools & applications people love, then teach them why.",
  bio: "A software engineer and developer advocate specializing in building exceptional digital experiences with a focus on performance, scalability, and developer education. With over 4 years at the intersection of code and community, I turn complex technical architectures into intuitive developer tools, actionable documentation, and engaging educational experiences.",
  location: "Nigeria",
  email: "oladotunlaniyan@gmail.com",
  heroImage: heroImage.src,
  metrics: [
    { label: "Experience", value: "4+ Years", context: "Engineering & DevRel" },
    { label: "Speaking", value: "40+ Events", context: "Keynotes & Workshops" },
    { label: "Community Reach", value: "10,000+", context: "Developers & Students" },
    { label: "Content Cadence", value: "Bi-Weekly", context: "Essays & Tutorials" }
  ],
  socials: {
    github: "https://github.com/oladotunlaniyan",
    linkedin: "https://www.linkedin.com/in/abdul-qawi-laniyan/",
    twitter: "https://x.com/devdotun",
    youtube: "https://youtube.com/@laniyanabdulqawi",
    substack: "https://laniyanabdulqawi.substack.com",
    hashnode: "https://devdotun.hashnode.dev",
    devto: "https://dev.to/laniyanabdulqawi",
    email: "mailto:oladotunlaniyan@gmail.com"
  }
};

export const EDUCATION: Education = {
  degree: "Bachelor of Science (B.Sc.)",
  field: "Computer Science",
  institution: "University of Ilorin (Unilorin)",
  location: "Ilorin, Kwara State, Nigeria",
  period: "Graduate",
  details: "Rigorous computer science curriculum emphasizing software engineering, algorithms, data structures, database systems, and computer network architectures. Actively led university developer communities, mentored hundreds of peer students, and organized hands-on technical bootcamps.",
  highlights: [
    "Core Team & Technical Lead at Google Developer Groups On Campus (GDGOC)",
    "Delivered keynote addresses at university tech festivals (NACOSS Techfest, Hult Prize)",
    "Architected the open-source GDGOC Unilorin Resource Hub to accelerate student developer onboarding"
  ]
};

export const EXPERIENCES: Experience[] = [
  {
    id: "weekendsofai",
    role: "Programme Lead",
    company: "Weekends of AI",
    period: "Oct — Dec 2026",
    location: "Remote",
    type: "Part-time",
    description: "Leading programme execution for Weekends of AI, helping participants build practical AI skills—from websites and automations to AI agents—over focused weekend cohorts.",
    achievements: [
      "Directed weekend build-series programming, scheduling, and participant flow",
      "Coordinated hands-on learning tracks focused on shipping practical AI projects",
      "Supported community engagement and smooth delivery across cohorts"
    ],
    skills: ["Programme Leadership", "AI Education", "Community Operations", "Workshops"],
    companyUrl: "https://weekendsofai.com/"
  },
  {
    id: "logos-circle-steward",
    role: "Steward",
    company: "Logos Circle Ilorin",
    period: "2025 — Present",
    location: "Ilorin, Nigeria",
    type: "Volunteer",
    description: "Combining technical education with community and ecosystem development around decentralized, privacy-preserving, and sovereign technology.",
    achievements: [
      "Led local technical education sessions introducing developers to peer-to-peer protocols",
      "Grew and stewarded the Ilorin community chapter through meetups and workshops",
      "Connected builders with ecosystem resources and open technical discussions"
    ],
    skills: ["Technical Education", "Ecosystem Development", "Community Leadership", "Protocols"],
    companyUrl: "https://logos-ilorin-circle.vercel.app/"
  },
  {
    id: "aiesec",
    role: "Frontend Engineer",
    company: "AIESEC in Nigeria",
    period: "Aug 2024 — 2025",
    location: "Nigeria",
    type: "Volunteer",
    description: "Built conference websites and the primary web application for AIESEC in Nigeria's national youth leadership and global exchange programs.",
    achievements: [
      "Developed conference websites and the primary React.js web application serving 2,000+ members across 15 states",
      "Applied mobile-first strategies resulting in a 60% boost in mobile user engagement",
      "Optimized application performance to reduce load times by 40% while meeting WCAG 2.1 accessibility standards"
    ],
    skills: ["React.js", "TypeScript", "WCAG 2.1", "Performance", "Conference Websites"],
    companyUrl: "https://www.aiesec.ng/"
  },
  {
    id: "smartlearn",
    role: "Lead Engineer & CTO",
    company: "SmartlearnNg",
    period: "Jan 2023 — Sep 2024",
    location: "Nigeria",
    type: "Co-founder",
    description: "Co-founded and spearheaded end-to-end engineering of an EdTech MVP tailored to Nigerian educational frameworks.",
    achievements: [
      "Architected responsive React.js and Next.js interfaces that increased user engagement by 40%",
      "Onboarded over 1,000 active students and learners within the first six months",
      "Built low-bandwidth accessible flows optimized for varying network constraints across Nigeria"
    ],
    skills: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "EdTech", "Product Strategy"]
  },
  {
    id: "hielite",
    role: "Front-End Developer",
    company: "Hie-lite Technologies",
    period: "Aug 2022 — Feb 2023",
    location: "Ibadan, Nigeria",
    type: "Part-time",
    description: "Developed and deployed dynamic, responsive web applications, created custom UI component libraries, and optimized frontend delivery for client products.",
    achievements: [
      "Built performant web interfaces with sub-second page loads and mobile-first responsiveness",
      "Mentored junior developer interns in modern JavaScript standards, Git workflows, and frontend best practices",
      "Collaborated closely with design teams to translate wireframes into responsive production code"
    ],
    skills: ["JavaScript", "React.js", "Responsive UI", "Mentorship", "Git"]
  },
  {
    id: "sow-academy",
    role: "Software Development Tutor",
    company: "Sow Academy",
    period: "Feb 2022 — Jan 2023",
    location: "Nigeria",
    type: "Part-time",
    description: "Delivered hands-on instruction in core web development technologies, structured project-based coding exercises, and guided students and interns.",
    achievements: [
      "Instructed students in HTML5, CSS3, modern JavaScript, and algorithmic problem-solving",
      "Created approachable curriculum modules that boosted student project completion rates",
      "Managed academy web platforms and implemented SEO strategies to support enrollments"
    ],
    skills: ["Web Development Instruction", "HTML5/CSS3", "JavaScript", "Curriculum Design", "SEO"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "gdgoc-resource-hub",
    title: "GDGOC Unilorin Resource Hub",
    category: "Community Platform",
    description: "A comprehensive developer resource hub and curriculum directory built for the GDGOC Unilorin tech community.",
    fullDescription: "Architected and built a centralized resource directory designed to onboard hundreds of aspiring software engineers and tech enthusiasts. The hub organizes learning roadmaps, curated toolkits, workshop recordings, and technical articles into an intuitive, accessible experience.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    image: project1.src,
    link: "https://github.com/Oladotunlaniyan/GDGOC-resource-hub",
    github: "https://github.com/Oladotunlaniyan/GDGOC-resource-hub",
    featured: true,
    highlights: [
      "Serves hundreds of active student developers across Kwara State",
      "Categorized roadmaps covering frontend, backend, UI/UX, and cloud engineering",
      "Open-source community repository with multiple student contributors"
    ]
  },
  {
    id: "whisper-board",
    title: "Whisper Board",
    category: "Web3 & P2P",
    description: "An anonymous and decentralized message board application built with Next.js and Waku P2P protocol.",
    fullDescription: "A privacy-first decentralized communication experiment built on the Waku network. Whisper Board enables users to broadcast and subscribe to censorship-resistant messages in real time without creating centralized user accounts or exposing metadata.",
    technologies: ["Next.js", "Waku Protocol", "React", "TypeScript", "Tailwind CSS"],
    image: project2.src,
    link: "https://github.com/Oladotunlaniyan/whisper-waku-chat",
    github: "https://github.com/Oladotunlaniyan/whisper-waku-chat",
    featured: true,
    highlights: [
      "Zero centralized database dependency — pure peer-to-peer message relay",
      "Ephemeral message filtering with cryptographic message validation",
      "Featured in deep-dive technical articles detailing decentralized messaging UX"
    ]
  },
  {
    id: "open-designers",
    title: "Open Designers",
    category: "Community Platform",
    description: "A community-driven platform for designers and developers to collaborate, share resources, and showcase work openly.",
    fullDescription: "Co-founded and engineered the online platform for Open Designers, an initiative dedicated to democratizing design resources, fostering designer-developer collaboration, and hosting open critique sessions across African creative communities.",
    technologies: ["React", "Tailwind CSS", "Vite", "Motion"],
    image: project3.src,
    link: "https://open-designers.org/",
    featured: true,
    highlights: [
      "Community hub uniting hundreds of UI/UX designers and frontend developers",
      "Interactive asset showcase with responsive design libraries and templates",
      "Organized regular critique sessions and cross-disciplinary hackathons"
    ]
  },
  {
    id: "zuri-corp",
    title: "Zuri Corp.",
    category: "Full Stack",
    description: "A modern corporate web application for Zuri Corp showcasing enterprise services, team roster, and project portfolios.",
    fullDescription: "Delivered a high-performance corporate web platform focusing on brand storytelling, responsive layouts, smooth micro-interactions, and lead capture. Built with modern React and Tailwind CSS with strict attention to mobile performance.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
    image: project4.src,
    link: "https://zuri-landing-six.vercel.app/",
    featured: false,
    highlights: [
      "Lighthouse 95+ score across performance, accessibility, and SEO",
      "Interactive service selector with dynamic quotation inquiry flows",
      "Fluid responsive layout tested across multiple screen form factors"
    ]
  },
  {
    id: "rayos-clinic",
    title: "Rayo's Health Clinic",
    category: "Client Work",
    description: "A modern healthcare portal for Rayo's Health Clinic providing service directories, booking inquiries, and health guides.",
    fullDescription: "Designed and engineered an empathetic, accessible digital front door for a primary healthcare clinic. The application streamlines patient discovery, appointment scheduling information, emergency guidance, and departmental directory navigation.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Motion"],
    image: project5.src,
    link: "https://rayosclinic.vercel.app/",
    featured: false,
    highlights: [
      "Accessible typography and high-contrast color scheme for diverse patients",
      "Simplified appointment booking inquiry funnel",
      "Fast static-site generation ensuring instant load times on low-bandwidth networks"
    ]
  },
  {
    id: "devfest-ilorin",
    title: "Devfest Ilorin",
    category: "Community Platform",
    description: "The official web platform for Devfest Ilorin, featuring speaker schedules, registration flows, and event announcements.",
    fullDescription: "Built the high-traffic official event website for Devfest Ilorin, the largest developer conference in North-Central Nigeria. Managed ticket registration links, speaker announcements, sponsor tiers, and live agenda updates for 1,000+ attendees.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
    image: project6.src,
    link: "https://devfestilorin.com/",
    featured: true,
    highlights: [
      "Supported 1,000+ developer attendees navigating event schedules",
      "Interactive schedule filtering by tracks (Mobile, Web, AI, Cloud)",
      "Zero downtime during peak ticket release and live conference streaming"
    ]
  }
];

export const TALKS: Talk[] = [
  {
    id: "logos-tech-stack",
    title: "Introduction to the Logos Tech Stack",
    type: "Technical Talk",
    venue: "Logos Circle Premiere Ilorin 2025",
    location: "Ilorin, Nigeria",
    year: "2025",
    audience: "50+ developers",
    image: gallery1.src,
    link: "https://x.com/devdotun",
    description: "Deep dive into sovereign technologies, peer-to-peer protocols, and building privacy-preserving decentralized applications using the Logos ecosystem."
  },
  {
    id: "nacoss-techfest",
    title: "Architecting Modern Full-Stack Applications",
    type: "Keynote",
    venue: "NACOSS Techfest, University of Ilorin",
    location: "Ilorin, Nigeria",
    year: "2024",
    audience: "500+ students & engineers",
    image: gallery3.src,
    link: "https://www.linkedin.com/in/abdul-qawi-laniyan/",
    description: "Keynote address delivered to 500+ computing students on bridging academic computer science with industry software engineering practices and open source."
  },
  {
    id: "hultprize-keynote",
    title: "Technology for Impact: Building Products That Scale",
    type: "Keynote",
    venue: "Hult Prize OnCampus 2025, Main Auditorium",
    location: "University of Ilorin, Nigeria",
    year: "2025",
    audience: "500+ founders & innovators",
    image: gallery5.src,
    link: "https://www.linkedin.com/in/abdul-qawi-laniyan/",
    description: "Inspiring student entrepreneurs on leveraging web technologies, rapid prototyping, and developer communities to solve pressing socio-economic challenges."
  },
  {
    id: "gdg-community-workshop",
    title: "Demystifying Next.js & Modern Frontend Architecture",
    type: "Workshop",
    venue: "GDGOC Hands-on Workshop",
    location: "Ilorin, Nigeria",
    year: "2024",
    audience: "120+ attendees",
    image: gallery6.src,
    link: "https://github.com/Oladotunlaniyan/GDGOC-resource-hub",
    description: "Interactive live-coding masterclass breaking down React Server Components, server actions, and layout composition for modern web applications."
  }
];

export const ARTICLES: Article[] = [
  {
    id: "shazam-clone",
    title: "I Tried Cloning Shazam with React and Node.js: Here's What I Learned",
    platform: "Hashnode",
    date: "2025",
    reads: "100+ reads",
    image: gallery4.src,
    link: "https://devdotun.hashnode.dev/i-tried-cloning-shazam-with-react-and-nodejs-heres-what-i-learned",
    summary: "A technical breakdown exploring audio fingerprinting, web audio APIs, Node.js audio processing streams, and the challenges of client-side acoustics.",
    tags: ["React", "Node.js", "Web Audio API", "Architecture"]
  },
  {
    id: "waku-whisper-board",
    title: "Whisper Board: Building a Private, Decentralized Messaging Experience with Waku and React",
    platform: "Dev.to",
    date: "2025",
    reads: "50+ reads",
    image: gallery7.src,
    link: "https://dev.to/laniyanabdulqawi/whisper-board-building-a-private-decentralized-messaging-experience-with-waku-2o79",
    summary: "How to engineer peer-to-peer ephemeral messaging without centralized servers, detailing Waku light node integration in Next.js browser environments.",
    tags: ["Web3", "Waku", "React", "Decentralized"]
  },
  {
    id: "internship-directory",
    title: "Building an Internship Directory Using React Router and Google Sheets as a Database",
    platform: "Hashnode",
    date: "2025",
    reads: "100+ reads",
    image: gallery2.src,
    link: "https://devdotun.hashnode.dev/",
    summary: "Practical guide demonstrating how community builders can stand up rapid data-driven portals for student job hunters without maintaining database servers.",
    tags: ["React Router", "API Integration", "Community", "Productivity"]
  }
];

export const COMMUNITIES: Community[] = [
  {
    id: "dev-league",
    name: "Dev League",
    role: "Founder & Community Lead",
    organization: "Dev League Community",
    description: "Founded and actively lead Dev League, a rapidly growing technology community connecting thousands of emerging and experienced software engineers, designers, and tech creators across Nigeria.",
    highlights: [
      "Built an engaged tech community supporting thousands of members",
      "Organized regular technical sessions, career AMAs, and collaborative coding sprints",
      "Created structured onboarding resources and open-source project squads"
    ],
    impact: "Thousands of Members",
    image: gallery2.src,
    link: "https://x.com/devdotun"
  },
  {
    id: "gdgoc-unilorin",
    name: "GDG On Campus Unilorin",
    role: "Core Team & Technical Lead",
    organization: "Google Developer Groups On Campus",
    description: "Leading technical workshops, mentoring student developers, and spearheading software engineering curriculum for one of the most active university developer communities in Nigeria.",
    highlights: [
      "Engineered the official GDGOC Resource Hub for hundreds of student members",
      "Organized study jams on Google Cloud, web development, and open source",
      "Mentored student teams in local and regional hackathons"
    ],
    impact: "800+ Students Mentored",
    image: gallery1.src,
    link: "https://github.com/Oladotunlaniyan/GDGOC-resource-hub"
  },
  {
    id: "devfest-ilorin-community",
    name: "Devfest Ilorin",
    role: "Frontend Engineer",
    organization: "Google Developer Groups Ilorin",
    description: "Built the frontend platform for the premier annual developer gathering in Kwara State, collaborating with organizers to serve 1,000+ attendees.",
    highlights: [
      "Engineered responsive frontend interfaces on devfestilorin.com for registration and schedule discovery",
      "Ensured fast mobile performance across peak conference ticket releases",
      "Supported multi-track speaker lineups, sponsors, and community photo archives"
    ],
    impact: "1,000+ Conference Attendees",
    image: gallery6.src,
    link: "https://devfestilorin.com/"
  },
  {
    id: "logos-circle-ilorin",
    name: "Logos Circle Ilorin",
    role: "Steward",
    organization: "Logos Network",
    description: "Combining technical education with community and ecosystem development around sovereign tech stacks, decentralized protocols, and user privacy rights.",
    highlights: [
      "Organized and stewarded Logos Circle Ilorin gatherings and workshops",
      "Combined hands-on technical education with local ecosystem development",
      "Introduced developers to peer-to-peer protocols and censorship resistance"
    ],
    impact: "50+ Protocol Builders",
    image: gallery5.src,
    link: "https://logos-ilorin-circle.vercel.app/"
  },
  {
    id: "open-designers-community",
    name: "Open Designers",
    role: "Frontend Engineer",
    organization: "Open Designers Community",
    description: "Contributing frontend engineering to a grassroots initiative bridging UI/UX designers and developers through open collaboration.",
    highlights: [
      "Built frontend experiences for open-designers.org showcasing community design systems",
      "Supported open-source design toolkits, templates, and component specifications",
      "Collaborated across design and engineering teams to keep resources accessible"
    ],
    impact: "300+ Creatives Reached",
    image: gallery3.src,
    link: "https://open-designers.org/"
  },
  {
    id: "dx-mentorship",
    name: "DXMentorship & dxdevrel_guides",
    role: "Community Contributor",
    organization: "DXMentorship Ecosystem",
    description: "Active contributor to the open-source dxdevrel_guides repository, documenting industry best practices, developer friction logs, and practical advocacy strategies for the global DevRel community.",
    highlights: [
      "Contributed guides on developer experience and community enablement",
      "Collaborated with international DevRel practitioners on documentation standards",
      "Published open resources to lower the barrier to entry for aspiring developer advocates"
    ],
    impact: "Global Open Source Resource",
    image: gallery4.src,
    link: "https://github.com/Tabintel/dxdevrel_guides"
  }
];

export const DEVREL_PILLARS = [
  {
    number: "01",
    title: "Technical Content & Documentation",
    description: "I write technical documentation and guides that actually get read. By treating documentation as a core product with real user feedback loops, I reduce time-to-first-hello-world for developers.",
    points: [
      "Step-by-step interactive code walk-throughs and architecture diagrams",
      "Production-ready starter templates and sample repositories",
      "Deep-dive technical essays on protocols, performance, and best practices"
    ]
  },
  {
    number: "02",
    title: "Speaking & Hands-on Workshops",
    description: "Having spoken to audiences ranging from intimate technical circles to 500+ seat university auditoriums, I specialize in turning complex technical abstractions into memorable, pragmatic concepts.",
    points: [
      "Keynotes on modern software engineering paradigms and community building",
      "Live-coding workshops where developers build working apps before they leave",
      "Fostering welcoming environments for questions and peer learning"
    ]
  },
  {
    number: "03",
    title: "Developer Feedback Loops & Product Advocacy",
    description: "DevRel isn't a one-way broadcast—it's a two-way bridge. I advocate for developers internally by gathering friction logs, identifying usability blockers, and collaborating with engineering teams to fix them.",
    points: [
      "Systematic friction logging during developer onboarding",
      "Translating community pain points into actionable engineering issues",
      "Building open-source developer tooling that solves recurring bottlenecks"
    ]
  }
];
