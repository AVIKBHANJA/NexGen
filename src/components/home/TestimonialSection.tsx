const testimonials = [
  {
    name: "Sarah Chen",
    title: "Founder, TechFlow SaaS",
    quote:
      "NexGen built our entire digital presence in just 8 weeks. The website alone brought us 340+ qualified leads in the first month. They really understand startup needs.",
    rating: 5,
    image: "👩‍💼",
  },
  {
    name: "Marcus Johnson",
    title: "CEO, Growth Marketing Agency",
    quote:
      "What impressed me most was their speed and understanding of our business. The AI chatbot they built reduced our support workload by 60% while improving customer satisfaction.",
    rating: 5,
    image: "👨‍💼",
  },
  {
    name: "Emma Rodriguez",
    title: "Content Creator, 100K+ followers",
    quote:
      "They helped me build my personal brand with a professional website and automation tools. My audience and income grew 3x in 6 months.",
    rating: 5,
    image: "👩‍🎨",
  },
];

export default function TestimonialSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
            Testimonials
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Loved by Our Clients
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-soft border border-gray-200 hover:shadow-soft-lg transition-smooth"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 italic">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="text-3xl">{testimonial.image}</div>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-600 text-sm">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
