import adamBelloImg from "@/assets/recommendations/adam-bello.jpg";
import joanaVirgyImg from "@/assets/recommendations/joana-virgy.jpg";
import victorOmoniyiImg from "@/assets/recommendations/victor-omoniyi.jpg";
import lawalZainabImg from "@/assets/recommendations/lawal-zainab.jpg";
import mohammedLawalImg from "@/assets/recommendations/mohammed-lawal.jpg";
import nurudeenOkikiolaImg from "@/assets/recommendations/nurudeen-okikiola.jpg";

export interface Recommendation {
  id: string;
  name: string;
  role: string;
  relationship: string;
  date: string;
  avatar: string;
  paragraphs: string[];
  tone: "default" | "sand" | "warm";
  truncatedOnSource?: boolean;
}

export const LINKEDIN_RECOMMENDATIONS_URL =
  "https://www.linkedin.com/in/abdul-qawi-laniyan/details/recommendations/";

export const RECOMMENDATIONS: Recommendation[] = [
  {
    id: "adam-bello",
    name: "Adam Bello",
    role: "Product & Program Marketing · Community & Ecosystem Builder",
    relationship: "Worked with Abdul-Qawi on the same team",
    date: "July 13, 2025",
    avatar: adamBelloImg.src,
    tone: "default",
    paragraphs: [
      "I've worked with Qawi in multiple settings, and one trait that stands out is his reliability — he consistently delivers on his commitments. He is highly technically skilled, proactive, and a true community builder. He brings people together, evident in the personal community he's developed. I highly recommend him for his skills, work ethic, and ability to unite people around a common purpose.",
    ],
  },
  {
    id: "joana-bacelar-virgy",
    name: "Joana Bacelar Virgy",
    role: "Global Community Manager at EF Hult Prize Foundation",
    relationship: "Managed Abdul-Qawi directly",
    date: "July 7, 2025",
    avatar: joanaVirgyImg.src,
    tone: "warm",
    paragraphs: [
      "I had the great pleasure of working closely with Abdul-Qawi during his time as Campus Director for the Hult Prize. From the outset, he stood out as a proactive and visionary leader, someone who could turn an idea into a vibrant, high-impact reality. His ability to build a strong volunteer team, engage stakeholders, and lead with clarity and purpose made his program truly exceptional.",
      "What set him apart was his consistency and commitment to excellence. He approached every task, from strategic outreach to event execution, with professionalism, care, and adaptability. Under his leadership, the program earned recognition as one of the Hult Prize Top 5 Best Programs in Sub-Saharan Africa 2024–2025, reflecting significant impact and engagement.",
      "Abdul-Qawi successfully organized 25 events, both physical and virtual, engaging over 7,200 participants. His program reached more than 5,000 students through sessions and campaigns, nurtured a vibrant community of 900+ active members, and hosted the first-ever 4-day Incubation Week focused on SDGs and social entrepreneurship. Six expert judges evaluated competing teams, with 26 teams registered and 5 finalists selected. Partnerships with universities, schools, charities, and companies helped broaden the program's reach and impact. Abdul-Qawi brings a rare combination of empathy, strategic thinking, and bold initiative. He is not only a talented organizer and communicator but a true changemaker. I am confident he will continue making meaningful contributions wherever he goes, and I recommend him wholeheartedly.",
    ],
  },
  {
    id: "victor-omoniyi",
    name: "Victor Omoniyi",
    role: "Student Researcher · Embedded Systems Engineer",
    relationship: "Studied with Abdul-Qawi",
    date: "March 18, 2023",
    avatar: victorOmoniyiImg.src,
    tone: "sand",
    paragraphs: [
      "I fully recommend Abdul-Qawi Laniyan as a potential developer. From his intelligent problem-solving techniques to his team collaboration and being a resourceful developer. Abdul-Qawi Laniyan is a right option for clients that needs service in his space.",
    ],
  },
  {
    id: "lawal-zainab",
    name: "Lawal Zainab",
    role: "Program Facilitator at Hielite Academy",
    relationship: "Managed Abdul-Qawi directly",
    date: "March 10, 2023",
    avatar: lawalZainabImg.src,
    tone: "default",
    truncatedOnSource: true,
    paragraphs: [
      "If you're looking to work with someone who can help you reach your full potential, Abdul-Qawi is that person. As I remember Abdul-Qawi was a very productive person and is a multi-skilled person with vast knowledge. His focus keeps everything moving smoothly, he make sure all deadline are met, and make sure that…",
    ],
  },
  {
    id: "mohammed-lawal",
    name: "Mohammed Lawal",
    role: "Software Engineer · Backend & Blockchain Developer",
    relationship: "Abdul-Qawi's mentor",
    date: "March 9, 2023",
    avatar: mohammedLawalImg.src,
    tone: "warm",
    paragraphs: [
      "I highly recommend Abdul-qawi as a talented web developer and great team player. His problem-solving skills, attention to detail, and collaborative nature set him apart from others. He is always eager to learn and improve, making him a valuable asset to any project or team.",
    ],
  },
  {
    id: "nurudeen-okikiola",
    name: "Nurudeen Okikiola",
    role: "Product Management · Business Analysis · Agile Delivery",
    relationship: "Worked with Abdul-Qawi",
    date: "October 30, 2022",
    avatar: nurudeenOkikiolaImg.src,
    tone: "sand",
    truncatedOnSource: true,
    paragraphs: [
      "Abdul-Qawi is one of the uncommon web developers I have met. His teamwork spirit is also one that is worth mentioning. Great team player and always ready to learn and improve…",
    ],
  },
];
