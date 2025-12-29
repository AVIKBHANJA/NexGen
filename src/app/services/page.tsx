import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import ServicesHero from "@/components/services/ServicesHero";

export const metadata: Metadata = {
  title: "Services | NexGen Studio",
  description:
    "Explore our digital solutions: web design, AI tools, automation, and more.",
};

const services = [
  {
    id: 1,
    title: "Website Design & Development",
    icon: "🌐",
    description:
      "Modern, responsive websites that convert visitors into customers.",
    for: "Startups, small businesses, and creators who need a professional online presence.",
    includes: [
      "Custom website design",
      "Responsive development",
      "SEO optimization",
      "Fast loading speeds",
      "Mobile-first approach",
    ],
    benefits: [
      "Increase brand credibility",
      "Better user experience",
      "Higher conversion rates",
      "Mobile accessibility",
      "Professional appearance",
    ],
  },
  {
    id: 2,
    title: "AI-Powered Tools & Generators",
    icon: "⚡",
    description:
      "Custom AI tools tailored to automate your workflows and boost productivity.",
    for: "Teams looking to save time and scale operations with intelligent automation.",
    includes: [
      "AI tool development",
      "Custom integrations",
      "API setup",
      "Data processing automation",
      "Intelligent workflows",
    ],
    benefits: [
      "Save hours of manual work",
      "Increase productivity",
      "Cost-effective scaling",
      "Smart decision-making",
      "Future-proof solutions",
    ],
  },
  {
    id: 3,
    title: "Website Automation & Chatbots",
    icon: "🤖",
    description:
      "Intelligent chatbots and automation systems that handle customer interactions 24/7.",
    for: "Businesses wanting to improve customer service and reduce operational costs.",
    includes: [
      "AI chatbot setup",
      "Customer support automation",
      "Lead qualification",
      "24/7 availability",
      "Natural language processing",
    ],
    benefits: [
      "24/7 customer support",
      "Reduce support costs",
      "Faster response times",
      "Better customer satisfaction",
      "Automated lead capture",
    ],
  },
  {
    id: 4,
    title: "Social Media & Digital Support",
    icon: "📱",
    description:
      "Complete digital presence management and social media strategy for growth.",
    for: "Creators, coaches, and brands building their online community.",
    includes: [
      "Social media strategy",
      "Content planning",
      "Community management",
      "Growth optimization",
      "Analytics & reporting",
    ],
    benefits: [
      "Increased engagement",
      "Audience growth",
      "Brand consistency",
      "Data-driven decisions",
      "Time-saving automation",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="pt-16">
      <ServicesHero />
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service) => (
              <ServiceDetail
                key={service.id}
                service={service}
                index={service.id}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
