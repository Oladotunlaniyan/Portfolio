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
import blockdagHall from '@/assets/blockdag-hackathon-3.jpg';
import techXCon2024 from '@/assets/li-post_1.jpg';
import techfest2026Hall from '@/assets/li-post_2a.jpg';
import wspHackathonWinners from '@/assets/li-post_4_wsp.jpg';
import gdgocHultTalk from '@/assets/li-post_8_gdgoc_talk.jpg';
import nakssSummit2024 from '@/assets/li-b2_2.jpg';
import angelhackSoiree2024 from '@/assets/li-b2_3.jpg';
import hultPrize2024Pitch from '@/assets/li-b2_4.jpg';
import privacyTechExpo2024 from '@/assets/li-b3_7.jpg';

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

export interface Livestream {
  id: string;
  title: string;
  channel: string;
  channelUrl: string;
  format: 'Livestream' | 'Live Workshop';
  thumbnail: string;
  link: string;
  description: string;
}

export interface Article {
  id: string;
  title: string;
  platform: 'Tribune Online' | 'Hashnode' | 'Dev.to' | 'Substack' | 'Medium';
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
    youtube: "https://www.youtube.com/@laniyanabdulqawi",
    instagram: "https://www.instagram.com/dotun.io/",
    tiktok: "https://www.tiktok.com/@dotun.io",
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
    id: "techfest-2026-other-side",
    title: "TechFest 2026 — \"The Other Side of Tech\"",
    type: "Keynote",
    venue: "University of Ilorin",
    location: "Ilorin, Nigeria",
    year: "2026",
    audience: "1,000+ attendees (250 Day 1 · 782 Day 2)",
    image: techfest2026Hall.src,
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_eventorganizing-tech-devrel-activity-7460287408878714880-zotE",
    description: "My 6th major conference planned — a two-day student tech conference built around a 4-pillar framework exposing students to careers beyond coding: Product Management, Cybersecurity, Cloud, DevRel, Technical Writing, and XR/VR."
  },
  {
    id: "wsp-nigeria-hackathon",
    title: "World Student Pitch (WSP) Nigeria Hackathon",
    type: "Workshop",
    venue: "WSP Nigeria · Supported by CREDO Holdings, Japan",
    location: "Nigeria",
    year: "2025",
    audience: "Student founders & builders",
    image: wspHackathonWinners.src,
    link: "https://www.linkedin.com/posts/seguncodes_hackathon-entrepreneurship-startupecosystem-activity-7401666465902510081-pRKx",
    description: "Co-organized the World Student Pitch (WSP) Nigeria Hackathon supported by CREDO Holdings (Japan), where the winning team earned a cash prize and a fully funded trip to pitch at the World Finals FY 2025/2026."
  },
  {
    id: "blockdag-hackathon-ilorin",
    title: "BlockDAG Network Overnight Hackathon",
    type: "Workshop",
    venue: "Ilorin Innovation Hub",
    location: "Ilorin, Nigeria",
    year: "2025",
    audience: "80+ developers · 16 teams",
    image: blockdagHall.src,
    link: "https://www.linkedin.com/posts/ibkhaleel_hackathon-blockdag-innovation-ugcPost-7388915759487389697-U_6Z/",
    description: "Facilitated a two-night overnight hackathon challenging 16 teams to build a NIST/ISO-aligned on-chain data transfer platform where only verified wallet keys can access sensitive data."
  },
  {
    id: "gdgoc-hultprize-2024",
    title: "Leveraging Tech Skills to Address Global Challenges",
    type: "Technical Talk",
    venue: "GDG On Campus Unilorin × Hult Prize",
    location: "Bevy · Online",
    year: "2024",
    audience: "Student developers & founders",
    image: gdgocHultTalk.src,
    link: "https://www.linkedin.com/posts/gdg-on-campus-university-of-ilorin_techies-assemble-weve-cooked-again-activity-7274746773728854017-rvyd",
    description: "Joint session with Glory Olaifa exploring how students can apply software engineering skills to global challenges, the Google Solutions Challenge, and the Hult Prize."
  },
  {
    id: "tech-x-con-devleague",
    title: "Tech X-Con 2024 by Dev League",
    type: "Workshop",
    venue: "Dev League Flagship Conference",
    location: "Nigeria",
    year: "2024",
    audience: "Dev League community",
    image: techXCon2024.src,
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7262017163174047744/",
    description: "Organized Dev League's flagship annual conference themed \"Leveraging Technology To Address Challenges In Nigeria.\""
  },
  {
    id: "nakss-tech-summit-2024",
    title: "Communication & Web Development for Beginners",
    type: "Panel",
    venue: "NAKSS Tech Summit 2024",
    location: "Kwara State, Nigeria",
    year: "2024",
    audience: "Students & emerging tech leaders",
    image: nakssSummit2024.src,
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_nakss-day-webdevelopment-ugcPost-7231541959662665730-869S/",
    description: "Two-day National Association of Kwara State Students summit (Aug 14–15, 2024): led a workshop on communication inside communities and joined a Day 2 panel on Web Development for beginners and community-driven growth."
  },
  {
    id: "angelhack-kodespot-soiree-2024",
    title: "Tech Soirée — AngelHack × KodeSpot",
    type: "Technical Talk",
    venue: "AngelHack × KodeSpot",
    location: "Nigeria",
    year: "2024",
    audience: "Developers & student builders",
    image: angelhackSoiree2024.src,
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_your-mentors-might-not-even-know-you-exist-ugcPost-7216007962287325186-LJrP/",
    description: "Spoke at AngelHack × KodeSpot's Tech Soirée on mentorship, growth, and navigating a career in software engineering and developer communities."
  },
  {
    id: "privacytech-expo-2024",
    title: "The PrivacyTech Expo 2024",
    type: "Workshop",
    venue: "Data Protection & Privacy Club · Arts Lecture Theatre, Unilorin",
    location: "Ilorin, Nigeria",
    year: "2024",
    audience: "Students & privacy professionals",
    image: privacyTechExpo2024.src,
    link: "https://www.linkedin.com/posts/raheemah-olawuyi-4446201b5_last-week-i-did-one-of-the-most-fulfilling-ugcPost-7213096565161283584-8RGC/",
    description: "Part of the organizing team for The PrivacyTech Expo (June 22, 2024) — themed \"Utilizing Privacy Enhancing Technologies to Safeguard Individuals' Privacy in the Digital Age\" — featuring industry partners including NDPC, DataPro, Olumide Babalola LP, and Tech Hive Advisory."
  },
  {
    id: "hult-prize-2024-smartlearn-pitch",
    title: "Pitching SmartlearnNg — Hult Prize OnCampus 2024",
    type: "Keynote",
    venue: "Hult Prize Foundation · University of Ilorin",
    location: "Ilorin, Nigeria",
    year: "2024",
    audience: "Judges, founders & student community",
    image: hultPrize2024Pitch.src,
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_pitchcompetition-hultprize2024-communitybuilding-ugcPost-7162361242337185793-JYdf/",
    description: "Pitched SmartlearnNg as founder/co-founder and made my first official appearance as Founder & Lead of Dev League as an official partner of Hult Prize UNILORIN 2024."
  },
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

export const LIVESTREAMS: Livestream[] = [
  {
    id: "logos-circles-stewarding",
    title: "Logos Circles: Stewarding and Activism",
    channel: "Logos",
    channelUrl: "https://www.youtube.com/@Logos_network",
    format: "Livestream",
    thumbnail: "https://i.ytimg.com/vi/In2_gYWUQvM/maxresdefault.jpg",
    link: "https://www.youtube.com/live/In2_gYWUQvM",
    description: "Live conversation on decentralized community initiatives, grassroots stewarding, and local civic problem-solving through Logos Circles in Nigeria."
  },
  {
    id: "vibecoding-waku-101-session-1",
    title: "Vibecoding with the Logos tech stack : Waku 101",
    channel: "Logos",
    channelUrl: "https://www.youtube.com/@Logos_network",
    format: "Live Workshop",
    thumbnail: "https://i.ytimg.com/vi/gbzSZvzXVIs/maxresdefault.jpg",
    link: "https://www.youtube.com/live/gbzSZvzXVIs",
    description: "Hands-on live session exploring AI-assisted development and building decentralized, privacy-preserving messaging apps with the Logos tech stack and Waku."
  },
  {
    id: "vibecoding-waku-101-session-2",
    title: "Vibecoding with the Logos Technology Stack - Waku 101",
    channel: "Logos",
    channelUrl: "https://www.youtube.com/@Logos_network",
    format: "Live Workshop",
    thumbnail: "https://i.ytimg.com/vi/34ABO8yXjl0/maxresdefault.jpg",
    link: "https://www.youtube.com/live/34ABO8yXjl0",
    description: "Live technical walkthrough covering rapid prototyping of peer-to-peer applications on Waku using modern AI-assisted coding workflows."
  }
];

export interface YoutubeVideo {
  id: string;
  title: string;
  channel: string;
  channelUrl: string;
  format: "Video" | "Short";
  thumbnail: string;
  link: string;
  description: string;
}

export const YOUTUBE_VIDEOS: YoutubeVideo[] = [
  {
    id: "v3uF7IfBb_g",
    title: "One Year of Logos Circle: What Showing Up Every Month Looks Like",
    channel: "Laniyan Abdul-Qawi",
    channelUrl: "https://www.youtube.com/@laniyanabdulqawi",
    format: "Video",
    thumbnail: "https://i.ytimg.com/vi/v3uF7IfBb_g/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=v3uF7IfBb_g",
    description: "A reflection on one year of running monthly Logos Circle gatherings and building a local developer community consistently."
  },
  {
    id: "NfzFcitsD40",
    title: "I Built an App That Lets You Scan Medicine Packaging | DrugGuard",
    channel: "Laniyan Abdul-Qawi",
    channelUrl: "https://www.youtube.com/@laniyanabdulqawi",
    format: "Video",
    thumbnail: "https://i.ytimg.com/vi/NfzFcitsD40/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=NfzFcitsD40",
    description: "Walkthrough of DrugGuard, an app built to scan medicine packaging and help verify medications."
  }
];

export const YOUTUBE_SHORTS: YoutubeVideo[] = [
  {
    id: "tl6QUoJfwOk",
    title: "Filled rooms for two days with 1000+ students to talk about the other side of tech.",
    channel: "Laniyan Abdul-Qawi",
    channelUrl: "https://www.youtube.com/@laniyanabdulqawi/shorts",
    format: "Short",
    thumbnail: "https://i.ytimg.com/vi/tl6QUoJfwOk/maxresdefault.jpg",
    link: "https://www.youtube.com/shorts/tl6QUoJfwOk",
    description: "Recap from two days of TechFest with 1,000+ students exploring careers beyond coding."
  },
  {
    id: "9Vx8mWinYE8",
    title: "SendHelp emergency platform interview with @Logos_network",
    channel: "Laniyan Abdul-Qawi",
    channelUrl: "https://www.youtube.com/@laniyanabdulqawi/shorts",
    format: "Short",
    thumbnail: "https://i.ytimg.com/vi/9Vx8mWinYE8/maxresdefault.jpg",
    link: "https://www.youtube.com/shorts/9Vx8mWinYE8",
    description: "Short clip from the SendHelp emergency platform interview with Logos Network."
  },
  {
    id: "de9wuEZosWU",
    title: "I brought together 10 teams for a startup pitch",
    channel: "Laniyan Abdul-Qawi",
    channelUrl: "https://www.youtube.com/@laniyanabdulqawi/shorts",
    format: "Short",
    thumbnail: "https://i.ytimg.com/vi/de9wuEZosWU/maxresdefault.jpg",
    link: "https://www.youtube.com/shorts/de9wuEZosWU",
    description: "Highlights from bringing 10 student teams together for a campus startup pitch."
  },
  {
    id: "3C9vGChrinY",
    title: "How does \"Login with Google\" actually work?",
    channel: "Laniyan Abdul-Qawi",
    channelUrl: "https://www.youtube.com/@laniyanabdulqawi/shorts",
    format: "Short",
    thumbnail: "https://i.ytimg.com/vi/3C9vGChrinY/maxresdefault.jpg",
    link: "https://www.youtube.com/shorts/3C9vGChrinY",
    description: "Quick explainer breaking down how Google sign-in works under the hood."
  },
  {
    id: "bma1AsB2t9c",
    title: "QR codes are interesting pieces of engineering, here's why",
    channel: "Laniyan Abdul-Qawi",
    channelUrl: "https://www.youtube.com/@laniyanabdulqawi/shorts",
    format: "Short",
    thumbnail: "https://i.ytimg.com/vi/bma1AsB2t9c/maxresdefault.jpg",
    link: "https://www.youtube.com/shorts/bma1AsB2t9c",
    description: "Short engineering breakdown of how QR codes work."
  },
  {
    id: "b78uaD_DjYg",
    title: "Ever wondered how Google Maps knows there's traffic?",
    channel: "Laniyan Abdul-Qawi",
    channelUrl: "https://www.youtube.com/@laniyanabdulqawi/shorts",
    format: "Short",
    thumbnail: "https://i.ytimg.com/vi/b78uaD_DjYg/maxresdefault.jpg",
    link: "https://www.youtube.com/shorts/b78uaD_DjYg",
    description: "Quick tech explainer on how location data powers live traffic detection."
  }
];

export interface CommunityAchievement {
  id: string;
  year: string;
  title: string;
  organization: string;
  detail: string;
  link?: string;
  linkLabel?: string;
}

export const COMMUNITY_ACHIEVEMENTS: CommunityAchievement[] = [
  {
    id: "weekendsofai-lead",
    year: "Oct–Dec 2026",
    title: "Programme Lead — Practical AI Build Series",
    organization: "Weekends of AI",
    detail: "Led weekend cohort programming helping participants ship practical AI workflows, websites, automations, and agents.",
    link: "https://weekendsofai.com/",
    linkLabel: "Visit weekendsofai.com"
  },
  {
    id: "techfest-2026-other-side",
    year: "May 2026",
    title: "TechFest 2026 — \"The Other Side of Tech\" (1,000+ Attendees)",
    organization: "NACOSS UNILORIN · 6th Major Conference Planned",
    detail: "Planned and delivered a two-day student tech conference (250 attendees on Day 1, 782 on Day 2) using a 4-pillar framework highlighting careers beyond coding: Product Management, Cybersecurity, Cloud, DevRel, Technical Writing, and XR/VR.",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_eventorganizing-tech-devrel-activity-7460287408878714880-zotE",
    linkLabel: "Read 4-pillar recap"
  },
  {
    id: "build-with-ai-preseries-2026",
    year: "Mar 2026",
    title: "Build With AI Pre-Series Session",
    organization: "GDG On Campus Unilorin",
    detail: "Co-delivered the Build With AI pre-series campus session bringing student developers together for hands-on AI learning and community building.",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_we-did-that-activity-7438267725816299522-rTCp",
    linkLabel: "View LinkedIn post"
  },
  {
    id: "wsp-nigeria-hackathon-2025",
    year: "Dec 2025",
    title: "Organizer, World Student Pitch (WSP) Nigeria Hackathon",
    organization: "WSP Nigeria · CREDO Holdings (Japan)",
    detail: "Organized the World Student Pitch Nigeria Hackathon supported by CREDO Holdings, Japan. The winning team received a cash prize and a fully funded trip to pitch at the World Finals of WSP FY 2025/2026.",
    link: "https://www.linkedin.com/posts/seguncodes_hackathon-entrepreneurship-startupecosystem-activity-7401666465902510081-pRKx",
    linkLabel: "View LinkedIn recap"
  },
  {
    id: "blockdag-hackathon-2025",
    year: "Oct 2025",
    title: "Facilitator, BlockDAG Network Overnight Hackathon",
    organization: "BlockDAG Network · Ilorin Innovation Hub",
    detail: "Co-facilitated a two-night overnight hackathon (Oct 11–12, 2025) uniting 80+ developers across 16 teams to build a secure NIST/ISO-aligned on-chain data transfer platform for emergency medical records and sensitive data.",
    link: "https://www.linkedin.com/posts/ibkhaleel_hackathon-blockdag-innovation-ugcPost-7388915759487389697-U_6Z/",
    linkLabel: "View LinkedIn recap"
  },
  {
    id: "hult-prize-spotlight-2025",
    year: "Jul 2025",
    title: "Program of the Year Nominee — Sub-Saharan Africa",
    organization: "EF Hult Prize Foundation (Global Spotlight)",
    detail: "Spotlighted by the global EF Hult Prize Foundation as a Sub-Saharan Africa Program of the Year Nominee during my tenure as Campus Director at the University of Ilorin.",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_i-lovee-when-i-get-spotlighted-thank-activity-7355872681663115265-EHRt",
    linkLabel: "View spotlight"
  },
  {
    id: "hult-prize-afrovax-2025",
    year: "Jun 2025",
    title: "Hult Prize at UNILORIN — Afrovax & Core Team Milestone",
    organization: "Hult Prize · University of Ilorin",
    detail: "Guided the Afrovax team and core organizing team through the Hult Prize at UNILORIN cycle as part of my Campus Director tenure.",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_so-proud-of-what-we-were-able-to-achieve-activity-7337249652917874690-sSGM",
    linkLabel: "View LinkedIn post"
  },
  {
    id: "nacoss-techfest-2025",
    year: "May 2025",
    title: "NACOSS TechFest 2025 — 800+ Students Hosted",
    organization: "NACOSS UNILORIN · Software Director Tenure",
    detail: "Co-hosted 800+ students at the University of Ilorin auditorium during my tenure as Software Director, featuring speakers Mustapha Hakeem Olasupo, Oluwatobi Ozenua, and Sub-Dean Bajeh Amos.",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_nacosstechfest-activity-7333779742975746048-0EmA",
    linkLabel: "View LinkedIn recap"
  },
  {
    id: "tribune-nacoss",
    year: "2025",
    title: "Featured in Nigerian Tribune — NACOSS TechFest",
    organization: "Nigerian Tribune / NACOSS UNILORIN",
    detail: "Press coverage spotlighting University of Ilorin computing students exploring emerging tech careers beyond software engineering under the theme \"The Other Side of Tech.\"",
    link: "https://tribuneonlineng.com/nigerian-computer-science-students-explore-emerging-careers-beyond-software-engineering/",
    linkLabel: "Read article"
  },
  {
    id: "hult-prize-director",
    year: "Feb 2025",
    title: "Convener & Campus Director, Hult Prize OnCampus",
    organization: "Hult Prize · University of Ilorin",
    detail: "Convened the OnCampus program themed \"Changing the World Through Social Enterprise\" — sent 300+ outreach emails, secured sponsors including Prestmit and Growth Padi, and hosted esteemed judges including Olusoji Oyawoye, Hon. Mariam Nnafatima Imam, Kayode Ishola, and Kamaldeen Kehinde.",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_in-trying-to-be-we-become-taslimah-activity-7292491531947540480-MwRx",
    linkLabel: "View LinkedIn recap"
  },
  {
    id: "gdgoc-hultprize-session",
    year: "Dec 2024",
    title: "Speaker, GDGOC Unilorin × Hult Prize Session",
    organization: "GDG On Campus Unilorin · Hult Prize",
    detail: "Spoke alongside Glory Olaifa on \"Leveraging Tech Skills to Address Global Challenges, Solutions Challenge, and HultPrize!\"",
    link: "https://www.linkedin.com/posts/gdg-on-campus-university-of-ilorin_techies-assemble-weve-cooked-again-activity-7274746773728854017-rvyd",
    linkLabel: "View announcement"
  },
  {
    id: "tech-x-con-devleague-2024",
    year: "Nov 2024",
    title: "Organizer, Tech X-Con 2024 (Dev League Flagship)",
    organization: "Dev League",
    detail: "Organized Dev League's flagship 2024 conference themed \"Leveraging Technology To Address Challenges In Nigeria.\"",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_privacytechexpo-techxcon-techcommunity-ugcPost-7262017089127792641-jyhA/",
    linkLabel: "View video recap"
  },
  {
    id: "nakss-tech-summit-2024",
    year: "Aug 2024",
    title: "Workshop Lead & Panelist, NAKSS Tech Summit",
    organization: "National Association of Kwara State Students",
    detail: "Conducted a workshop on communication within communities and as individuals, and joined a Day 2 panel on Web Development for beginners and leveraging community to advance tech skills (Aug 14–15, 2024).",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_nakss-day-webdevelopment-ugcPost-7231541959662665730-869S/",
    linkLabel: "View LinkedIn recap"
  },
  {
    id: "angelhack-kodespot-2024",
    year: "Jul 2024",
    title: "Speaker, AngelHack × KodeSpot \"Tech Soirée\"",
    organization: "AngelHack × KodeSpot",
    detail: "Delivered a speaking session at AngelHack × KodeSpot's Tech Soirée on mentorship, learning in public, and building early-career momentum.",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_your-mentors-might-not-even-know-you-exist-ugcPost-7216007962287325186-LJrP/",
    linkLabel: "View LinkedIn post"
  },
  {
    id: "privacytech-expo-2024",
    year: "Jun 2024",
    title: "Co-Organizer, The PrivacyTech Expo",
    organization: "Data Protection & Privacy Club · University of Ilorin",
    detail: "Part of the organizing team for The PrivacyTech Expo (June 22, 2024, Arts Lecture Theatre, Unilorin), bringing together students and privacy professionals with support from NDPC, DataPro, Olumide Babalola LP, Tech Hive Advisory, and Tech Policy Advisory.",
    link: "https://www.linkedin.com/posts/raheemah-olawuyi-4446201b5_last-week-i-did-one-of-the-most-fulfilling-ugcPost-7213096565161283584-8RGC/",
    linkLabel: "View LinkedIn recap"
  },
  {
    id: "hult-prize-2024-debut",
    year: "Feb 2024",
    title: "SmartlearnNg Pitch & Dev League Official Partner Debut",
    organization: "Hult Prize Foundation · University of Ilorin",
    detail: "Pitched SmartlearnNg as founder/co-founder and made my first official appearance as Founder & Lead of Dev League as an official community partner of Hult Prize UNILORIN 2024.",
    link: "https://www.linkedin.com/posts/abdul-qawi-laniyan_pitchcompetition-hultprize2024-communitybuilding-ugcPost-7162361242337185793-JYdf/",
    linkLabel: "View LinkedIn recap"
  },
  {
    id: "devfest-ilorin-impact",
    year: "2025",
    title: "Frontend Engineering for 1,000+ Conference Attendees",
    organization: "DevFest Ilorin",
    detail: "Shipped the official frontend experience for Ilorin's largest annual developer conference with zero downtime across ticket releases and live programming.",
    link: "https://devfestilorin.com/",
    linkLabel: "Visit devfestilorin.com"
  },
  {
    id: "gdgoc-mentorship",
    year: "2024–2025",
    title: "800+ Students Mentored & Resource Hub Built",
    organization: "GDG On Campus Unilorin",
    detail: "Organized hands-on study jams and built the GDGOC Resource Hub to onboard aspiring student developers across web, cloud, and open source.",
    link: "https://www.linkedin.com/in/abdul-qawi-laniyan/",
    linkLabel: "View on LinkedIn"
  },
  {
    id: "logos-steward",
    year: "2025–Present",
    title: "Steward — Technical Education & Ecosystem Development",
    organization: "Logos Circle Ilorin",
    detail: "Combined hands-on technical education with local community and ecosystem development around decentralized, privacy-preserving technology.",
    link: "https://logos-ilorin-circle.vercel.app/",
    linkLabel: "Visit chapter site"
  }
];

export const ARTICLES: Article[] = [
  {
    id: "hashnode-how-qr-codes-work",
    title: "How QR Codes Actually Work",
    platform: "Hashnode",
    date: "Mar 2026",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/uploads/covers/640ce802ff39bb474bd58d34/ed2177ce-6803-4a51-a99c-b41f2f89fa98.png",
    link: "https://devdotun.hashnode.dev/how-qr-codes-actually-work",
    summary: "QR codes are more than patterns. Here is how they encode data, detect orientation, and recover missing information.",
    tags: ["Engineering", "Development", "QR Code"]
  },
  {
    id: "devto-wallets-auth-layer",
    title: "Wallets Are the New Auth Layer",
    platform: "Dev.to",
    date: "Jan 2026",
    reads: "2 min read",
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Ff8ncox1i3p3mov14ebw9.png",
    link: "https://dev.to/laniyanabdulqawi/wallets-are-the-new-auth-layer-2pg5",
    summary: "If you have implemented authentication in Web2, Web3 wallets should not feel strange. They solve the same core problem differently.",
    tags: ["WebDev", "Web3", "Auth"]
  },
  {
    id: "hashnode-internship-directory",
    title: "How I Built an Internship Directory Using React Router and Google Sheets as a Database",
    platform: "Hashnode",
    date: "Dec 2025",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1765903399461/c5c8e72b-2b42-4656-af21-e6cb7f63412d.png",
    link: "https://devdotun.hashnode.dev/how-i-built-an-internship-directory-using-react-router-and-google-sheets-as-a-database",
    summary: "I built an internship directory in React using Google Sheets instead of a backend. Here's how it works and what I learned.",
    tags: ["React", "Google Sheets", "Databases"]
  },
  {
    id: "devto-whisper-board",
    title: "Whisper Board: Building a Private, Decentralized Messaging Experience with Waku",
    platform: "Dev.to",
    date: "Nov 2025",
    reads: "4 min read",
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fnajfgb0haq385xmsfo0q.png",
    link: "https://dev.to/laniyanabdulqawi/whisper-board-building-a-private-decentralized-messaging-experience-with-waku-2o79",
    summary: "Decentralized messaging is the future of censorship-resistant, privacy-first communication. Here's how Whisper Board works on Waku.",
    tags: ["Web3", "Waku", "Privacy"]
  },
  {
    id: "devto-realfi",
    title: "RealFi is the financial revolution we need",
    platform: "Dev.to",
    date: "Oct 2025",
    reads: "3 min read",
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fp6j3017snktlswk601pz.png",
    link: "https://dev.to/laniyanabdulqawi/realfi-is-the-financial-revolution-we-need-4ad6",
    summary: "Communities are living ecosystems, and at the core of every thriving ecosystem is finance built for real-world participation.",
    tags: ["Web3", "RealFi", "Funding the Commons"]
  },
  {
    id: "tribune-emerging-careers",
    title: "Nigerian computer science students explore emerging careers beyond software engineering",
    platform: "Tribune Online",
    date: "2025",
    reads: "Press Feature",
    image: gallery3.src,
    link: "https://tribuneonlineng.com/nigerian-computer-science-students-explore-emerging-careers-beyond-software-engineering/",
    summary: "Coverage of NACOSS TechFest at the University of Ilorin (\"The Other Side of Tech\"), highlighting AI, cybersecurity, XR, and DevRel pathways.",
    tags: ["Press", "NACOSS TechFest", "Community"]
  },
  {
    id: "devto-why-whisper-failed",
    title: "Why Whisper Failed and How Waku is Building the Future of Web3 Communication",
    platform: "Dev.to",
    date: "Sep 2025",
    reads: "4 min read",
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fijzh2kn60t2zna198lkp.png",
    link: "https://dev.to/laniyanabdulqawi/why-whisper-failed-and-how-waku-is-building-the-future-of-web3-communication-52g0",
    summary: "Blockchain technology doesn't inherently guarantee privacy. An exploration of Whisper's limits and Waku's scalable protocol design.",
    tags: ["Web3", "Open Source", "Waku"]
  },
  {
    id: "devto-codex-healthcare",
    title: "How Codex Storage Could Redefine Healthcare Data Security and Privacy",
    platform: "Dev.to",
    date: "Aug 2025",
    reads: "5 min read",
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fpnzz4q1h760v9abdhjqa.png",
    link: "https://dev.to/laniyanabdulqawi/how-codex-storage-could-redefine-healthcare-data-security-and-privacy-5g8d",
    summary: "Healthcare systems struggle with storing sensitive patient data safely. How decentralized Codex storage approaches durability and privacy.",
    tags: ["Data Privacy", "Healthcare", "Web3"]
  },
  {
    id: "hashnode-shazam-clone",
    title: "I Tried Cloning Shazam with React and Node.js — Here's What I Learned",
    platform: "Hashnode",
    date: "Jun 2025",
    reads: "Hashnode",
    image: gallery4.src,
    link: "https://devdotun.hashnode.dev/i-tried-cloning-shazam-with-react-and-nodejs-heres-what-i-learned",
    summary: "How I built a simplified Shazam clone using React, Node.js, and the Shazam API—covering browser audio processing and backend challenges.",
    tags: ["React", "Node.js", "Web Development"]
  },
  {
    id: "hashnode-ai-2025",
    title: "AI in 2025: What Devs (and Techies) Need to Know",
    platform: "Hashnode",
    date: "Apr 2025",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/stock/unsplash/eGGFZ5X2LnA/upload/a67b9f623448121d774af3c721effde4.jpeg",
    link: "https://devdotun.hashnode.dev/ai-in-2025-what-devs-and-techies-need-to-know",
    summary: "A practical overview of AI trends, LLMs, agents, and tooling developers and tech professionals should understand.",
    tags: ["AI", "AI Tools", "Developers"]
  },
  {
    id: "hashnode-understanding-devrel",
    title: "Understanding DevRel: The Heart of Developer Connections",
    platform: "Hashnode",
    date: "Mar 2025",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1741906868487/b83f7edc-5b6b-4724-a1e2-1456d58e2ad7.png",
    link: "https://devdotun.hashnode.dev/understanding-devrel-the-heart-of-developer-connections",
    summary: "The fundamentals of Developer Relations (DevRel) and how it bridges the gap between developers and engineering teams.",
    tags: ["DevRel", "Community", "Advocacy"]
  },
  {
    id: "hashnode-pwa",
    title: "Why Progressive Web Apps are Transforming Web Development",
    platform: "Hashnode",
    date: "Sep 2024",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/stock/unsplash/UYsBCu9RP3Y/upload/98b4ad833bfb393d452cc13e888bbc2a.jpeg",
    link: "https://devdotun.hashnode.dev/why-progressive-web-apps-are-transforming-web-development",
    summary: "Lessons from scaling an EdTech MVP and why Progressive Web Apps offer resilient performance and installability.",
    tags: ["React", "PWA", "Performance"]
  },
  {
    id: "hashnode-react-performance",
    title: "How to Boost Performance in React Components",
    platform: "Hashnode",
    date: "Sep 2024",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1726686051179/f39e2ac4-eed8-459e-a9f5-4de56bf46b29.png",
    link: "https://devdotun.hashnode.dev/how-to-boost-performance-in-react-components",
    summary: "Practical strategies for minimizing unnecessary renders and expensive computations inside React applications.",
    tags: ["React", "Performance", "Tips"]
  },
  {
    id: "hashnode-sanity-cms",
    title: "A Beginner's Guide to Flexible Content Management Using Sanity.IO",
    platform: "Hashnode",
    date: "Aug 2024",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/stock/unsplash/shr_Xn8S8QU/upload/de49b19d4296633e202557938d253e2d.jpeg",
    link: "https://devdotun.hashnode.dev/a-beginners-guide-to-flexible-content-management-using-sanityio",
    summary: "How to set up dynamic, SEO-friendly structured content workflows using Sanity.io.",
    tags: ["CMS", "Sanity", "Web Development"]
  },
  {
    id: "hashnode-react-router",
    title: "Building a Multi-Page App with React Router DOM: A Comprehensive Guide",
    platform: "Hashnode",
    date: "May 2024",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/stock/unsplash/UYsBCu9RP3Y/upload/769fa2472ba904cdd044cb2a8151bf8e.jpeg",
    link: "https://devdotun.hashnode.dev/building-a-multi-page-app-with-react-router-dom-a-comprehensive-guide",
    summary: "A hands-on walkthrough covering React Router DOM setup, nested routing, lazy loading, and 404 handling.",
    tags: ["React", "React Router", "Frontend"]
  },
  {
    id: "hashnode-js-functions",
    title: "JavaScript Function Declaration vs. Function Expressions",
    platform: "Hashnode",
    date: "Feb 2024",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1708584869181/c8fe3c1b-d37e-431e-9b26-dccab273292e.png",
    link: "https://devdotun.hashnode.dev/javascript-function-declaration-vs-function-expressions-understanding-the-differences-for-effective-coding",
    summary: "Clear breakdown of hoisting, syntax, and practical use cases comparing function declarations and expressions.",
    tags: ["JavaScript", "Fundamentals"]
  },
  {
    id: "hashnode-js-data-structures",
    title: "Efficient Data Management in JavaScript: Exploring Built-In Data Structures",
    platform: "Hashnode",
    date: "Jan 2024",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1704228515523/c672e1b3-e05a-4451-b202-15b33b3fc4a6.png",
    link: "https://devdotun.hashnode.dev/efficient-data-management-in-javascript-exploring-built-in-data-structures",
    summary: "Exploring arrays, objects, maps, and sets to structure application data cleanly and efficiently.",
    tags: ["JavaScript", "Data Structures"]
  },
  {
    id: "hashnode-git-routine",
    title: "Daily Git Push Routine: A Step-by-Step Guide",
    platform: "Hashnode",
    date: "Nov 2023",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1693784821754/9487720d-3aef-46e6-806e-50a9c6d3f30d.jpeg",
    link: "https://devdotun.hashnode.dev/daily-git-push-routine-a-step-by-step-guide",
    summary: "A practical daily version control workflow to build consistent Git and GitHub habits.",
    tags: ["Git", "GitHub", "Workflow"]
  },
  {
    id: "hashnode-css-box-model",
    title: "Mastering the CSS Box Model: A Comprehensive Guide for Web Developers",
    platform: "Hashnode",
    date: "Sep 2023",
    reads: "Hashnode",
    image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1694163785135/9e80f91a-360d-49fd-a964-25c980a90cfb.png",
    link: "https://devdotun.hashnode.dev/mastering-the-css-box-model-a-comprehensive-guide-for-web-developers",
    summary: "Demystifying margin, border, padding, and content sizing to control web layouts with confidence.",
    tags: ["CSS", "Web Design", "Frontend"]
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
