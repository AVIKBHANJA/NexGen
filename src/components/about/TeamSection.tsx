const team = [
  {
    name: "Avik Bhanja",
    role: "Founder & Creative Director",
    bio: "Full-stack designer with 2+ years in startups.Full-stack engineer specializing in Next.js and modern web architecture. ",
    icon: "👨‍💼",
  },
  {
    name: "Jeet Kangsabanik",
    role: "Co-Founder & Lead Developer",
    bio: " Full Stack Web Developer with experince in React Native and mobile app development.",
    icon: "👨‍💻",
  }
];

export default function TeamSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
            Our Team
          </p>
          <h2 className="text-4xl font-bold text-gray-900">Meet the Experts</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 border border-gray-200 hover:shadow-soft-lg transition-smooth text-center"
            >
              <div className="text-6xl mb-4">{member.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {member.name}
              </h3>
              <p className="text-sm font-semibold text-blue-600 mb-4">
                {member.role}
              </p>
              <p className="text-gray-600 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
