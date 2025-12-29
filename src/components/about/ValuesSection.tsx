const values = [
  {
    icon: "🎯",
    title: "Results-Driven",
    description:
      "We measure success by your growth. Every project is laser-focused on delivering tangible results.",
  },
  {
    icon: "⚡",
    title: "Speed & Agility",
    description:
      "Startup mentality means we move fast without sacrificing quality. Quick iterations, rapid delivery.",
  },
  {
    icon: "💡",
    title: "Innovation First",
    description:
      "We stay on the cutting edge of technology and design. Your solutions will be modern and future-proof.",
  },
  {
    icon: "👥",
    title: "Collaborative",
    description:
      "You're not a ticket number. We work closely with you as a true partner in your growth.",
  },
  {
    icon: "💎",
    title: "Quality Obsessed",
    description:
      "Premium design and clean code aren't negotiable. Every pixel and every line matters.",
  },
  {
    icon: "🚀",
    title: "Growth Mindset",
    description:
      "We don't just build. We help you scale, optimize, and reach your full potential.",
  },
];

export default function ValuesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
            Our Values
          </p>
          <h2 className="text-4xl font-bold text-gray-900">
            What We Stand For
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl shadow-soft border border-gray-200 hover:shadow-soft-lg transition-smooth"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
