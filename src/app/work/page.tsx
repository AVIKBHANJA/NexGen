import type { Metadata } from "next";
import CaseStudyGrid from "@/components/work/CaseStudyGrid";
import WorkHero from "@/components/work/WorkHero";

export const metadata: Metadata = {
  title: "Work & Case Studies | NexGen Studio",
  description:
    "See how we helped startups and businesses grow with our digital solutions.",
};

const caseStudies = [
  {
    id: 1,
    title: "SaaS Platform Launch",
    problem:
      "Early-stage SaaS startup needed a professional website and brand presence.",
    solution:
      "Built a modern marketing website with product showcase and automated lead capture.",
    result: "340% increase in qualified leads within 3 months",
    tags: ["Web Design", "Development", "Lead Capture"],
  },
  {
    id: 2,
    title: "E-commerce Store Optimization",
    problem: "Online store had high bounce rates and low conversion rates.",
    solution:
      "Redesigned UX, optimized checkout flow, and integrated AI recommendations.",
    result: "156% increase in conversion rate, 2.3x more revenue",
    tags: ["UX/UI", "Optimization", "AI Integration"],
  },
  {
    id: 3,
    title: "AI Chatbot Implementation",
    problem: "Customer support team overwhelmed with repetitive inquiries.",
    solution:
      "Implemented intelligent chatbot to handle 80% of common questions.",
    result: "65% reduction in support tickets, 24/7 availability",
    tags: ["AI", "Automation", "Support"],
  },
  {
    id: 4,
    title: "Digital Transformation",
    problem: "Traditional agency needed to modernize their digital presence.",
    solution:
      "Built entire digital ecosystem including website, client portal, and automation.",
    result: "5x increase in online inquiries, $2M+ in new revenue",
    tags: ["Full Stack", "Strategy", "Development"],
  },
  {
    id: 5,
    title: "Content Creator Brand Launch",
    problem: "Creator needed cohesive brand and digital strategy.",
    solution:
      "Built personal brand website, social media strategy, and automation tools.",
    result: "Grew audience to 50K+ followers, launched digital products",
    tags: ["Brand", "Digital Strategy", "Social Media"],
  },
  {
    id: 6,
    title: "Mobile App Development",
    problem: "Startup wanted to reach iOS and Android users efficiently.",
    solution: "Developed cross-platform mobile app with real-time features.",
    result: "Launched on both stores, 10K+ downloads in first month",
    tags: ["Mobile", "Development", "Cross-Platform"],
  },
];

export default function WorkPage() {
  return (
    <main className="pt-16">
      <WorkHero />
      <CaseStudyGrid caseStudies={caseStudies} />
    </main>
  );
}
