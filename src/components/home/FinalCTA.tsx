import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
          Ready to Transform Your Digital Presence?
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Let's discuss your project and how we can help you grow. Book a free
          30-minute consultation with our team.
        </p>
        <Link
          href="/contact"
          className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-smooth shadow-lg hover:shadow-soft-lg"
        >
          Book Your Free Consultation
        </Link>
      </div>
    </section>
  );
}
