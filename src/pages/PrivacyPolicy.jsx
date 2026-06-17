import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary-dark hover:text-primary mb-12">
          <ArrowLeft className="h-4 w-4" /> Back to SKYHOLD
        </Link>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter mb-3">Privacy Policy</h1>
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-12">Last updated · June 2026</p>

        <div className="space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">What we collect</h2>
            <p>When you place an order or contact us, we collect your name, email, shipping address, phone number and order details. Payment information is processed securely by our payment provider — we never store full card numbers.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">How we use it</h2>
            <p>We use your information to fulfil and ship orders, provide customer support, send order updates, and — only with your consent — share occasional product news. We never sell your data.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">Cookies</h2>
            <p>Our store uses essential cookies to keep your cart working and analytics cookies to understand how the site is used. You can disable non-essential cookies in your browser at any time.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">Your rights</h2>
            <p>You can request access to, correction of, or deletion of your personal data at any time by emailing <a href="mailto:hello@skyholdtape.com" className="text-primary-dark underline">hello@skyholdtape.com</a>. We respond within 30 days.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
