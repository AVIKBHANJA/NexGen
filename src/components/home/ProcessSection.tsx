const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, goals, and target audience through detailed consultations.",
    icon: "🔍",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Our team creates stunning designs and strategies tailored to your vision.",
    icon: "🎨",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop robust, scalable solutions using modern technology and best practices.",
    icon: "⚙️",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We deploy your project, optimize performance, and ensure smooth operation.",
    icon: "🚀",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
            Our Process
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Simple, Proven, Effective
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 left-full w-full h-0.5 bg-gradient-to-r from-blue-400 to-transparent" />
              )}

              <div className="bg-white p-8 rounded-xl shadow-soft border border-gray-200 relative z-10">
                <div className="text-5xl font-bold text-blue-600 mb-3 opacity-20">
                  {step.number}
                </div>
                <div className="text-3xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
