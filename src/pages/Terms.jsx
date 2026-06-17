import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary-dark hover:text-primary mb-12">
          <ArrowLeft className="h-4 w-4" /> Back to SKYHOLD
        </Link>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter mb-3">Terms &amp; Returns</h1>
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-12">Last updated · June 2026</p>

        <div className="space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">Orders</h2>
            <p>By placing an order you confirm the shipping details are correct. We process orders within 1 business day. Prices are shown in your local currency and include applicable taxes at checkout.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">Shipping</h2>
            <p>Standard shipping is free on orders over $35 and arrives in 2–5 business days. Express options are available at checkout. We ship nationwide.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">30-day hold-or-refund guarantee</h2>
            <p>If SKYHOLD doesn't hold the way we promise, return it within 30 days for a full refund — even if the roll is opened. Unused rolls in original packaging can be returned for any reason within 30 days.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">Proper use</h2>
            <p>SKYHOLD is rated by surface and weight. Always follow the weight limits printed on each pack and allow 24 hours for the bond to reach full strength. We are not liable for damage caused by exceeding stated limits or applying to unsuitable surfaces.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
