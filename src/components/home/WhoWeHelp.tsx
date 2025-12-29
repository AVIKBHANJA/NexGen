const audiences = [
  {
    title: "Startup Founders",
    description:
      "Launch faster with a professional online presence and scalable systems.",
    icon: "🚀",
  },
  {
    title: "Small Business Owners",
    description:
      "Modernize your business with web tools, automation, and digital marketing.",
    icon: "💼",
  },
  {
    title: "Content Creators",
    description:
      "Build your personal brand with a website, tools, and community strategy.",
    icon: "🎬",
  },
  {
    title: "Coaches & Consultants",
    description:
      "Deliver your services digitally with automation and online presence.",
    icon: "📚",
  },
];

export default function WhoWeHelp() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
            Who We Serve
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Built for Growth-Minded Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl shadow-soft border border-gray-100 hover:shadow-soft-lg transition-smooth"
            >
              <div className="text-5xl mb-4">{audience.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {audience.title}
              </h3>
              <p className="text-gray-600 text-lg">{audience.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
