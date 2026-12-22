import project1 from "@/assets/project1.png";
import project2 from "@/assets/project2.png";
import project3 from "@/assets/project3.png";
import project4 from "@/assets/project4.png";
import project5 from "@/assets/project5.png";
import project6 from "@/assets/project6.png";
import gamahShot from "@/assets/screenshots/gamah-projects.png";
import ninefiveapShot from "@/assets/screenshots/ninefiveap.png";
import aiesecShot from "@/assets/screenshots/aiesec-ng.png";
import wahalaShot from "@/assets/screenshots/wahala.png";
import nacossShot from "@/assets/screenshots/nacoss.png";
import internshipShot from "@/assets/screenshots/internship-directory.png";
import logosIlorinShot from "@/assets/screenshots/logos-ilorin.png";
import clinicalEhrShot from "@/assets/screenshots/clinical-ehr-repo.png";
import drugGuardShot from "@/assets/screenshots/drug-guard.png";

export type StudioSectionKey = "civic-tech" | "commercial" | "open-source";

export interface StudioProject {
  id: string;
  index: string;
  section: StudioSectionKey;
  title: string;
  subtitle: string;
  year: string;
  status: string;
  description: string;
  problem: string;
  purpose: string;
  outcome: string;
  technologies: string[];
  image: string;
  customDomain: boolean;
  domainLabel?: string;
  liveUrl?: string;
  githubUrl?: string;
  featuredOnHome?: boolean;
  collaborative?: boolean;
  teamNote?: string;
  collaborators?: string[];
}

export const STUDIO_CATEGORY_LABELS: Record<StudioSectionKey, string> = {
  "civic-tech": "Civic Tech",
  commercial: "Freelance",
  "open-source": "Open Source",
};

/**
 * Curated Outpost catalog ordered strictly by:
 * 1. Live applications on custom (non-Vercel) domains
 * 2. Live shipped applications on Vercel subdomains
 * 3. Open-source repositories & system builds
 */
export const STUDIO_PROJECTS: StudioProject[] = [
  // ─── 1. CUSTOM NON-VERCEL DOMAINS ───────────────────────────────────────────
  {
    id: "open-designers",
    index: "01",
    section: "open-source",
    title: "Open Designers",
    subtitle: "Open design & dev community platform",
    year: "2025",
    status: "Live Platform",
    description:
      "Web platform for an open-source movement uniting African designers and frontend engineers around free Figma files, templates, and UI kits.",
    problem:
      "High-quality design systems and starter kits are frequently locked behind paywalls, slowing down emerging designers and developer teams.",
    purpose:
      "Create a shared digital home for openly licensed resources, community meetups, Figma contributions, and cross-discipline collaboration.",
    outcome:
      "Co-founded and built the platform supporting hundreds of creatives accessing free templates and design critiques.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion"],
    image: project3.src,
    customDomain: true,
    domainLabel: "open-designers.org",
    liveUrl: "https://open-designers.org/",
    featuredOnHome: true,
  },
  {
    id: "devfest-ilorin",
    index: "02",
    section: "open-source",
    title: "DevFest Ilorin",
    subtitle: "Conference platform for 1,000+ attendees",
    year: "2025",
    status: "Live Platform",
    description:
      "The official digital hub for Ilorin's largest annual developer conference, hosting speaker lineups, hackathon info, sponsors, and photo archives.",
    problem:
      "Large multi-track regional conferences need a single resilient source of truth that stays fast during traffic spikes on mobile connections.",
    purpose:
      "Give attendees, sponsors, and speakers one clear place to navigate schedules, ticketing, community photo drops, and hackathon details.",
    outcome:
      "Served 1,000+ attendees with zero downtime across ticket releases and three days of live event programming.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    image: project6.src,
    customDomain: true,
    domainLabel: "devfestilorin.com",
    liveUrl: "https://devfestilorin.com/",
    featuredOnHome: true,
  },
  {
    id: "gamah-projects",
    index: "03",
    section: "commercial",
    title: "Gamah Projects",
    subtitle: "Project delivery & development firm site",
    year: "2025",
    status: "Client Delivery",
    description:
      "Corporate web platform for Gamah Projects showcasing its infrastructure and project delivery services across Africa from feasibility to handover.",
    problem:
      "Prospective institutional clients and partners needed a clear, credible digital presence communicating project expertise, risk management, and past work.",
    purpose:
      "Present Gamah's services, portfolio, and contact pathways with clean architectural restraint and fast mobile responsiveness.",
    outcome:
      "Shipped a live production corporate website on a custom domain tailored for partner discovery and client inquiries.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    image: gamahShot.src,
    customDomain: true,
    domainLabel: "gamahprojects.com",
    liveUrl: "https://www.gamahprojects.com/",
    featuredOnHome: true,
  },
  {
    id: "ninefiveap",
    index: "04",
    section: "commercial",
    title: "95AP",
    subtitle: "Online storefront for socks & scarves",
    year: "2025",
    status: "Live Storefront",
    description:
      "E-commerce storefront for 95AP, an apparel brand curating everyday socks and scarves with catalog browsing, product collections, and checkout.",
    problem:
      "Growing apparel brands lose conversions when shoppers have to place orders manually over social DMs without a browsable catalog or cart.",
    purpose:
      "Give customers a fast, editorial shopping experience to explore collections, add items to cart, and complete purchases online.",
    outcome:
      "Live custom-domain online store featuring product collections, search, cart drawer, account access, and mobile-first browsing.",
    technologies: ["E-commerce", "Storefront UX", "Responsive Design", "Catalog"],
    image: ninefiveapShot.src,
    customDomain: true,
    domainLabel: "ninefiveap.com",
    liveUrl: "https://ninefiveap.com/",
    featuredOnHome: true,
  },
  {
    id: "aiesec-nigeria",
    index: "05",
    section: "civic-tech",
    title: "AIESEC in Nigeria",
    subtitle: "Youth leadership & exchange platform",
    year: "2025",
    status: "Team Build",
    description:
      "Official national website for AIESEC in Nigeria connecting young people to global volunteer, talent, teacher exchange, and leadership programs.",
    problem:
      "Prospective youth applicants and partner organizations needed one clear, trustworthy hub to understand exchange programs, local membership, and partnership options.",
    purpose:
      "Make program discovery, blog stories, applications, and corporate partner inquiries effortless across the country.",
    outcome:
      "Contributed as part of the team that designed and built the national platform serving youth exchange applicants and partner organizations.",
    technologies: ["Web Platform", "TypeScript", "React", "Responsive Design"],
    image: aiesecShot.src,
    customDomain: true,
    domainLabel: "aiesec.ng",
    liveUrl: "https://www.aiesec.ng/",
    featuredOnHome: true,
    collaborative: true,
    teamNote: "Built as part of the engineering team",
  },

  // ─── 2. OTHER SHIPPED LIVE APPLICATIONS ────────────────────────────────────
  {
    id: "wahala",
    index: "06",
    section: "civic-tech",
    title: "SendHelp (Wahala)",
    subtitle: "Emergency response directory for Nigerians",
    year: "2026",
    status: "Team Build",
    description:
      "A calm, rapid-access emergency directory connecting Nigerians to verified critical response contacts filtered by state and LGA.",
    problem:
      "During urgent incidents, people lose valuable minutes sorting through outdated web pages, unverified phone numbers, and fragmented social media posts.",
    purpose:
      "Put clear, trustworthy emergency numbers one tap away in an interface engineered for clarity and speed under stress and weak networks.",
    outcome:
      "Built collaboratively with GitHub contributor Emzzy241 as a lightweight TypeScript web app with location-aware state/LGA emergency lookup.",
    technologies: ["TypeScript", "React", "Responsive UX", "Vercel"],
    image: wahalaShot.src,
    customDomain: false,
    domainLabel: "wahala-mu.vercel.app",
    liveUrl: "https://wahala-mu.vercel.app",
    githubUrl: "https://github.com/Oladotunlaniyan/Wahala",
    featuredOnHome: true,
    collaborative: true,
    collaborators: ["Emzzy241"],
    teamNote: "Collaborative build with Emzzy241",
  },
  {
    id: "clinical-ehr",
    index: "07",
    section: "commercial",
    title: "Clinical EHR",
    subtitle: "Electronic health records for clinics",
    year: "2026",
    status: "System Build",
    description:
      "A focused electronic health records system for primary healthcare workers managing patient biodata, medical records, prescriptions, and lab results.",
    problem:
      "Small clinics often rely on paper folders or bloated enterprise software that slows down routine intake, diagnosis logging, and prescription tracking.",
    purpose:
      "Provide a minimal, role-based clinical workspace with strict database-level access controls for admins, doctors, nurses, and records officers.",
    outcome:
      "Built solo with React, TypeScript, Vite, Express, and Supabase Auth + Row Level Security covering patient workflows and staff permissions.",
    technologies: ["TypeScript", "React", "Supabase RLS", "Express", "Tailwind CSS"],
    image: clinicalEhrShot.src,
    customDomain: false,
    domainLabel: "github.com/Oladotunlaniyan/Clinical_EHR",
    githubUrl: "https://github.com/Oladotunlaniyan/Clinical_EHR",
  },
  {
    id: "drug-guard",
    index: "08",
    section: "civic-tech",
    title: "Drug Guard",
    subtitle: "Medicine safety verification for Nigeria",
    year: "2026",
    status: "Live Web App",
    description:
      "A mobile-first verification app that lets people search medicines, scan packaging, and verify registration in Nigeria against NAFDAC's Greenbook dataset.",
    problem:
      "Counterfeit and unregistered drugs pose a direct threat to public health, yet checking NAFDAC's public Greenbook registry on a phone is slow and difficult at the point of purchase.",
    purpose:
      "Give everyday buyers and pharmacists an instant, friction-free way to search and verify registered medicines before trusting a medication.",
    outcome:
      "Built solo with a custom NAFDAC Greenbook ingestion pipeline collecting ~7,443 registered drug records from ~8,941 total entries.",
    technologies: ["TypeScript", "React", "Vite", "NAFDAC Greenbook"],
    image: drugGuardShot.src,
    customDomain: false,
    domainLabel: "drugguard.vercel.app",
    liveUrl: "https://drugguard.vercel.app/",
    githubUrl: "https://github.com/Oladotunlaniyan/Drug-Guard",
  },
  {
    id: "nacoss-unilorin",
    index: "09",
    section: "civic-tech",
    title: "NACOSS Unilorin",
    subtitle: "Student computing association portal",
    year: "2025",
    status: "Team Build",
    description:
      "Official web platform for the Nigeria Association of Computer Science Students at the University of Ilorin covering events, blogs, and resources.",
    problem:
      "Departmental announcements, study resources, and event updates were scattered across chat groups and disappeared quickly for new students.",
    purpose:
      "Give thousands of computing students one dependable portal for departmental events, articles, resources, and community contact points.",
    outcome:
      "Built collaboratively with Emzzy241 and AmeerAlabi to centralize student initiatives, TechFest recaps, and academic resources.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    image: nacossShot.src,
    customDomain: false,
    domainLabel: "nacoss.vercel.app",
    liveUrl: "https://nacoss.vercel.app",
    githubUrl: "https://github.com/Oladotunlaniyan/NACOSS",
    collaborative: true,
    collaborators: ["Emzzy241", "AmeerAlabi"],
    teamNote: "Collaborative build with Emzzy241 & AmeerAlabi",
  },
  {
    id: "internship-directory",
    index: "10",
    section: "civic-tech",
    title: "Internship Directory",
    subtitle: "Zero-cost student opportunity board",
    year: "2026",
    status: "Live Tool",
    description:
      "A pragmatic internship listing platform powered by Google Sheets as the database and Google Forms for community submissions.",
    problem:
      "Student groups often abandon opportunity boards because maintaining paid databases, admin dashboards, and moderation servers is unsustainable.",
    purpose:
      "Keep early-career roles discoverable by pairing a fast React Router frontend with familiar spreadsheet tooling anyone on the team can update.",
    outcome:
      "Live directory indexing real paid and unpaid Nigerian tech internships with search, refresh, and zero database hosting cost.",
    technologies: ["TypeScript", "React Router", "Google Sheets API", "Tailwind CSS"],
    image: internshipShot.src,
    customDomain: false,
    domainLabel: "internship-directory.vercel.app",
    liveUrl: "https://internship-directory.vercel.app",
    githubUrl: "https://github.com/Oladotunlaniyan/internship_directory",
  },
  {
    id: "logos-circle-ilorin",
    index: "11",
    section: "open-source",
    title: "Logos Circle Ilorin",
    subtitle: "Digital freedom community chapter site",
    year: "2025",
    status: "Live Platform",
    description:
      "Community web hub for Logos Circle Ilorin introducing trustless, censorship-resistant technology and local collective innovation.",
    problem:
      "Local chapters exploring decentralized and privacy-first tooling need a clear, welcoming entry point to onboard curious builders.",
    purpose:
      "Present the chapter's mission, educational meetups, and onboarding paths with a minimal, focused editorial design.",
    outcome:
      "Shipped as the public digital home for the Ilorin chapter alongside hands-on workshops on decentralized protocols.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: logosIlorinShot.src,
    customDomain: false,
    domainLabel: "logos-ilorin-circle.vercel.app",
    liveUrl: "https://logos-ilorin-circle.vercel.app",
    githubUrl: "https://github.com/Oladotunlaniyan/logos-ilorin-circle",
  },
  {
    id: "rayos-clinic",
    index: "12",
    section: "commercial",
    title: "Rayo's Health Clinic",
    subtitle: "Healthcare website & patient booking",
    year: "2025",
    status: "Client Delivery",
    description:
      "A clear, trustworthy digital front door for a primary healthcare clinic covering medical services, emergency details, and appointment requests.",
    problem:
      "Prospective patients lacked an accessible, mobile-friendly site to verify available care options and book appointments without phone delays.",
    purpose:
      "Build credibility and streamline patient inquiries through calm visual hierarchy, clear contact routes, and high-contrast readable typography.",
    outcome:
      "Delivered a fast static-first Next.js web application tailored for effortless discovery across desktop and mobile devices.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    image: project5.src,
    customDomain: false,
    domainLabel: "rayosclinic.vercel.app",
    liveUrl: "https://rayosclinic.vercel.app/",
  },
  {
    id: "zuri-corp",
    index: "13",
    section: "commercial",
    title: "Zuri Corp",
    subtitle: "Corporate platform & venture showcase",
    year: "2025",
    status: "Team Build",
    description:
      "A corporate web platform built for Zuri Corp to present its mission, venture portfolio (Pine, Findr), and partnership inquiries.",
    problem:
      "The organization needed a cohesive web presence capable of introducing multiple sub-products clearly to partners, talent, and investors.",
    purpose:
      "Pair refined brand storytelling with disciplined layout rhythm, light/dark theme polish, and crisp client conversion pathways.",
    outcome:
      "Built collaboratively with Babalolaolawale and AbdulmateenAl as a responsive React application with Framer Motion transitions.",
    technologies: ["TypeScript", "React", "React Router", "Framer Motion", "Tailwind CSS"],
    image: project4.src,
    customDomain: false,
    domainLabel: "zuri-landing-six.vercel.app",
    liveUrl: "https://zuri-landing-six.vercel.app/",
    githubUrl: "https://github.com/Oladotunlaniyan/zuri-landing",
    collaborative: true,
    collaborators: ["Babalolaolawale", "AbdulmateenAl"],
    teamNote: "Collaborative build with Babalolaolawale & AbdulmateenAl",
  },

  // ─── 3. OPEN-SOURCE REPOSITORIES & SYSTEMS ──────────────────────────────────
  {
    id: "gdgoc-resource-hub",
    index: "14",
    section: "civic-tech",
    title: "GDGOC Unilorin Resource Hub",
    subtitle: "Open-access tech education portal",
    year: "2024",
    status: "Community Hub",
    description:
      "A centralized learning directory built to give university students structured roadmaps, toolkits, and career guides at zero cost.",
    problem:
      "Aspiring student developers face scattered tutorials and high barriers to entry when trying to pick a track across frontend, backend, cloud, or machine learning.",
    purpose:
      "Replace fragmented chat links with an approachable, community-maintained documentation hub tailored to student onboarding.",
    outcome:
      "Structured multi-track learning paths and open contribution guidelines used by hundreds of student members at the University of Ilorin.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    image: project1.src,
    customDomain: false,
    domainLabel: "Community Archive",
  },
  {
    id: "whisper-board",
    index: "15",
    section: "open-source",
    title: "Whisper Board",
    subtitle: "Decentralized P2P messaging on Waku",
    year: "2025",
    status: "Open Source",
    description:
      "An anonymous, serverless message board where notes broadcast across a peer-to-peer Waku network without central user accounts or databases.",
    problem:
      "Most real-time messaging demos assume centralized storage and identity tracking, hiding how browser-native decentralized networks actually operate.",
    purpose:
      "Explore privacy-preserving communication UX and share a clean reference implementation for developers learning the Waku React SDK.",
    outcome:
      "Published open-source Next.js + Waku SDK codebase alongside a technical walkthrough article on Dev.to.",
    technologies: ["Next.js", "Waku SDK", "JavaScript", "Protobuf", "React"],
    image: project2.src,
    customDomain: false,
    domainLabel: "github.com/Oladotunlaniyan/whisper-board",
    githubUrl: "https://github.com/Oladotunlaniyan/whisper-board",
  },
];

export const HOME_FEATURED_PROJECTS = STUDIO_PROJECTS.filter(
  (p) => p.featuredOnHome
).slice(0, 6);
