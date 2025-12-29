import Link from "next/link";

const services = [
  {
    icon: "🌐",
    title: "Website Design & Development",
    description:
      "Custom, responsive websites that convert visitors into customers.",
  },
  {
    icon: "⚡",
    title: "AI-Powered Tools",
    description: "Intelligent automation solutions tailored to your workflow.",
  },
  {
    icon: "🤖",
    title: "Chatbots & Automation",
    description:
      "AI chatbots that provide 24/7 customer support and lead capture.",
  },
  {
    icon: "📱",
    title: "Digital Strategy",
    description:
      "Social media, content strategy, and digital presence optimization.",
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
            Our Services
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed Online
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From stunning websites to intelligent automation, we deliver
            end-to-end digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 bg-gray-50 rounded-xl hover:shadow-soft-lg transition-smooth hover:-translate-y-1 border border-gray-100"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 text-blue-600 font-semibold hover:text-blue-700 transition-smooth group"
          >
            Explore All Services
            <span className="group-hover:translate-x-1 transition-smooth">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
