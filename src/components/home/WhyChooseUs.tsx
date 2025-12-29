const reasons = [
  {
    title: "Student-Led Innovation",
    description:
      "Fresh perspective combined with proven expertise. We understand startup challenges.",
    icon: "💡",
  },
  {
    title: "Affordable Premium Quality",
    description:
      "Get high-end design and development without the big agency price tag.",
    icon: "💎",
  },
  {
    title: "Fast Turnaround",
    description:
      "Agile workflows mean your project launches in weeks, not months.",
    icon: "⚡",
  },
  {
    title: "Dedicated Support",
    description:
      "You get a dedicated team, not a project manager in a department of 200.",
    icon: "👥",
  },
  {
    title: "Results-Focused",
    description:
      "We measure success by your growth: leads, conversions, and revenue.",
    icon: "📈",
  },
  {
    title: "Future-Proof Solutions",
    description:
      "Built with modern tech stack that scales with your ambitions.",
    icon: "🔮",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
            Why Choose Us
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            What Sets Us Apart
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 hover:shadow-soft-lg transition-smooth"
            >
              <div className="text-4xl mb-4">{reason.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-700">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
