import civicSendHelpImg from "@/assets/images/civic_send_help_1794427472342.jpg";
import project1 from "@/assets/project1.png";
import project2 from "@/assets/project2.png";

export interface CivicProject {
  id: string;
  name: string;
  tagline: string;
  category: string;
  problem: string;
  solution: string;
  roleAndContribution: string;
  impact: string;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  status: 'Active Initiative' | 'Community Prototype' | 'Production Hub';
  technologies: string[];
}

interface CivicDonationConfig {
  walletNetwork: string;
  walletAddress: string;
  directSupportEmail: string;
  networkNotice: string;
}

export const CIVIC_DONATION_CONFIG: CivicDonationConfig = {
  // Configured in one central place. The user will provide the actual address and network:
  walletNetwork: "[I WILL PROVIDE THIS]",
  walletAddress: "[I WILL PROVIDE THIS]",
  directSupportEmail: "studio@laniyanabdulqawi.com",
  networkNotice: "Please double-check the network and recipient address before sending funds. Blockchain transactions cannot be reversed.",
};

export const CIVIC_PROJECTS: CivicProject[] = [
  {
    id: "send-help",
    name: "Send Help",
    tagline: "Rapid emergency distress alerting & mutual-aid coordination for communities in crisis",
    category: "Public Safety & Mutual Aid",
    problem:
      "During civic distress, natural disasters, or sudden localized emergencies, centralized emergency response lines can become unresponsive, overloaded, or inaccessible. Citizens in urgent need struggle to broadcast their exact GPS coordinates, status, and distress type to nearby volunteers, trusted family circles, or community aid responders without cumbersome app installations.",
    solution:
      "Send Help is a lightweight, responsive civic emergency reporting and mutual aid coordination platform. It enables individuals in jeopardy to dispatch instant, one-tap geo-tagged distress signals, broadcast verifiable crisis updates, and connect with verified local volunteers and emergency community responders in real time, even on low-bandwidth networks.",
    roleAndContribution:
      "Founder, Lead Engineer & Product Architect. Engineered the end-to-end web client, geolocation broadcast system, offline-first fallback mechanisms, and volunteer dispatch dashboard. Designed an intuitive crisis UI focused on high contrast, zero unnecessary friction, and immediate actionability.",
    impact:
      "Pioneered as an open civic resilience initiative to bridge the critical gap between distress occurrence and emergency volunteer arrival. Built with modular incident dispatching for local neighborhood watch and community response teams.",
    image: civicSendHelpImg.src,
    liveUrl: "https://sendhelp.vercel.app",
    githubUrl: "https://github.com/Oladotunlaniyan",
    status: "Active Initiative",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Geolocation API", "WebSockets / Push", "Leaflet Maps"],
  },
  {
    id: "gdgoc-resource-hub",
    name: "GDGOC Community Resource Hub",
    tagline: "Democratizing free tech education, roadmaps, and mentorship for underserved student developers",
    category: "Open Education & Digital Equity",
    problem:
      "Aspiring software engineers and university students in emerging tech hubs often face significant resource fragmentation, lack of structured curriculum roadmaps, and expensive barriers to entry when trying to break into modern technology disciplines like cloud, web development, and AI.",
    solution:
      "Created an open-access, community-governed resource portal housing curated multi-track learning roadmaps, open-source workshop curricula, recorded masterclasses, and an open peer-mentorship directory completely free of cost.",
    roleAndContribution:
      "Lead Community Architect & Full-Stack Developer. Designed the curriculum taxonomy, developed the searchable learning repository, and led the deployment of the community portal for university members.",
    impact:
      "Directly empowered 800+ student members across campus and regional communities to learn modern web, cloud, and open-source development, leading to student internships, open-source contributions, and hackathon wins.",
    image: project1.src,
    liveUrl: "https://gdg-unilag.vercel.app",
    githubUrl: "https://github.com/Oladotunlaniyan/gdg-unilag",
    status: "Production Hub",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Open Source Content"],
  },
  {
    id: "whisper-board",
    name: "Whisper Board",
    tagline: "Censorship-resistant anonymous public commentary & whistleblower bulletin powered by P2P protocols",
    category: "Digital Rights & Free Expression",
    problem:
      "In situations where public transparency or citizen feedback on institutional issues is suppressed, users face surveillance, centralized censorship, and data harvesting when attempting to voice concerns or report community injustices.",
    solution:
      "A decentralized, censorship-resistant public commentary bulletin built on peer-to-peer protocols (Waku). Operates without centralized servers or user tracking databases, allowing users to safely publish reports and participate in public civic discussions anonymously.",
    roleAndContribution:
      "Sole Developer. Integrated Waku protocol for peer-to-peer decentralized relaying, designed a zero-cookie, zero-tracking interface, and ensured private message propagation across web nodes.",
    impact:
      "Demonstrated the viability of serverless, resilient peer-to-peer communication tools for open civic discourse, earning recognition at decentralized communication hackathons.",
    image: project2.src,
    liveUrl: "https://whisper-board.vercel.app",
    githubUrl: "https://github.com/Oladotunlaniyan/whisper-board",
    status: "Community Prototype",
    technologies: ["React", "TypeScript", "Waku P2P", "Decentralized Protocols", "Web3"],
  },
];
