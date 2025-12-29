import type { Metadata } from 'next'
import ContactHero from '@/components/contact/ContactHero'
import ContactForm from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Contact & Book a Call | NexGen Studio',
  description: 'Get in touch with us for a free consultation and let's discuss your project.',
}

export default function ContactPage() {
  return (
    <main className="pt-16">
      <ContactHero />
      <div className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </div>
    </main>
  )
}
