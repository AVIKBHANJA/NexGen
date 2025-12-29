export default function AboutHero() {
  return (
    <section className="relative min-h-96 flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900 overflow-hidden pt-16">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
          About NexGen Studio
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          A student-led digital solutions studio built on innovation, quality,
          and a passion for helping startups succeed.
        </p>
      </div>
    </section>
  );
}
