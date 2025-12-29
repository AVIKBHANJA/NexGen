export default function MissionSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
              Our Story
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Building the Future of Digital
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              NexGen Studio started with a simple belief: startup founders and
              creators deserve access to high-quality, affordable digital
              solutions. Not generic templates. Not cookie-cutter agencies
              charging $50K+ for basic websites.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              We're a team of passionate students and young professionals who
              understand the startup mentality. We know the pressure of scaling
              fast, the importance of every dollar spent, and the need for
              technology that actually works.
            </p>
            <p className="text-lg text-gray-600">
              That's why we built NexGen—to deliver premium digital solutions at
              startup-friendly prices, without compromising on quality or
              innovation.
            </p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-12 text-white">
              <div className="space-y-6">
                <div>
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <p className="text-blue-100">Startups & Creators Helped</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">$5M+</div>
                  <p className="text-blue-100">Client Revenue Generated</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">1000+</div>
                  <p className="text-blue-100">Hours of Development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
