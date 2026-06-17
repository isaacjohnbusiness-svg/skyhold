import { useEffect, useRef, useState, createContext, useContext } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Menu, X, ArrowUpRight, ArrowRight, ArrowDown,
  ShieldCheck, Award, Truck, Layers, Frame, Rows3,
  Home, CloudSun, Scissors, Mail, MapPin, Clock,
  CheckCircle2, Upload, Trash2, Star, ShoppingBag, Plus, Minus,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'How it works', href: '#process' },
  { label: 'Strength', href: '#approach' },
  { label: 'Uses', href: '#services' },
  { label: 'Bulk & trade', href: '#contact' },
]

const SERVICES = [
  { icon: Layers, title: 'Heavy-duty mounting', text: 'Up to 15 lb of holding power per strip on drywall. Bonds in seconds, locks in 24 hours.' },
  { icon: Frame, title: 'Frames & gallery walls', text: 'Hang art, mirrors and frames perfectly level — no nails, no laser, no patching holes later.' },
  { icon: Rows3, title: 'Floating shelves & organizers', text: 'Mount lightweight shelves, racks, hooks and LED strips on almost any clean surface.' },
  { icon: Home, title: 'Damage-free & renter-safe', text: 'Peels away clean with no holes and no sticky residue. Your deposit stays exactly where it belongs.' },
  { icon: CloudSun, title: 'Indoor & outdoor', text: 'Waterproof acrylic core holds through heat, cold, steam and damp — bathrooms, kitchens, garages.' },
  { icon: Scissors, title: 'One roll, endless projects', text: 'Cut to any length with scissors. 16 ft per roll means one purchase covers the whole house.' },
]

const PRODUCTS = [
  {
    id: 'single', name: 'Single Roll', price: 12, unit: '16 ft × 1 in roll',
    blurb: 'One roll for a quick fix or a handful of frames.',
    features: ['16 ft of tape', 'Up to 15 lb per strip', 'Indoor & outdoor'],
    badge: null,
  },
  {
    id: 'triple', name: '3-Pack', price: 29, unit: '3 × 16 ft rolls',
    blurb: 'Our most popular — covers a full gallery wall with spares.',
    features: ['48 ft total', 'Save 19% vs singles', 'Free shipping included'],
    badge: 'Most popular',
  },
  {
    id: 'pro', name: 'Pro Bundle', price: 59, unit: '7 rolls + applicator',
    blurb: 'Seven rolls plus a pro applicator for a whole-home reno.',
    features: ['112 ft total', 'Best value per foot', 'Applicator + project guide'],
    badge: 'Best value',
  },
]

/* ----------------------------------------------------------------
   Cart store (context)
---------------------------------------------------------------- */
const CartContext = createContext(null)
const useCart = () => useContext(CartContext)

function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)

  const add = (product) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id)
      if (found) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { id: product.id, name: product.name, price: product.price, unit: product.unit, qty: 1 }]
    })
    setOpen(true)
  }
  const setQty = (id, qty) =>
    setItems((prev) => prev.flatMap((i) => (i.id === id ? (qty <= 0 ? [] : [{ ...i, qty }]) : [i])))
  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const clear = () => setItems([])

  const count = items.reduce((s, i) => s + i.qty, 0)
  const total = items.reduce((s, i) => s + i.qty * i.price, 0)

  return (
    <CartContext.Provider value={{ items, open, setOpen, add, setQty, remove, clear, count, total }}>
      {children}
    </CartContext.Provider>
  )
}

function Stars({ size = 'h-4 w-4' }) {
  return (
    <span className="inline-flex">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${size} fill-primary text-primary`} />
      ))}
    </span>
  )
}

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Logo({ dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-2xl bg-primary shadow-lg shadow-primary/30">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="sm:w-[30px] sm:h-[30px]">
          {/* antenna */}
          <rect x="11.6" y="2" width="0.9" height="3" rx="0.4" fill="#0E0D0B" />
          {/* left tower */}
          <rect x="3.4" y="10" width="4.3" height="11" rx="0.6" fill="#0E0D0B" />
          {/* center tall tower */}
          <rect x="9.3" y="5" width="5.4" height="16" rx="0.8" fill="#0E0D0B" />
          {/* right tower */}
          <rect x="16.3" y="12.5" width="4.3" height="8.5" rx="0.6" fill="#0E0D0B" />
          {/* lit windows on center tower */}
          <rect x="10.3" y="6.9" width="1.4" height="1.4" rx="0.25" fill="#F97316" />
          <rect x="12.3" y="6.9" width="1.4" height="1.4" rx="0.25" fill="#F97316" />
          <rect x="10.3" y="9.3" width="1.4" height="1.4" rx="0.25" fill="#F97316" />
          <rect x="12.3" y="9.3" width="1.4" height="1.4" rx="0.25" fill="#F97316" />
          {/* tape band wrapping the whole skyline */}
          <rect x="1.8" y="13.1" width="20.4" height="2.9" rx="0.9" fill="#FFFFFF" />
          <rect x="1.8" y="14.45" width="20.4" height="0.5" fill="#0E0D0B" fillOpacity="0.22" />
        </svg>
      </span>
      <span className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
        SKY<span className="text-primary">HOLD</span>
      </span>
    </div>
  )
}

function CartButton({ dark = false }) {
  const { count, setOpen } = useCart()
  return (
    <button
      onClick={() => setOpen(true)}
      className={`relative grid h-10 w-10 place-items-center rounded-full transition-colors ${dark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-ink/5 text-ink hover:bg-ink/10'}`}
      aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
    >
      <ShoppingBag className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-white text-[10px] font-bold tabular-nums shadow">
          {count}
        </span>
      )}
    </button>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl rounded-full px-4 sm:px-6 py-2.5 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-black/5' : 'bg-deep/40 backdrop-blur-md border border-white/10 shadow-lg shadow-black/20'
        }`}
      >
        <div className="flex items-center justify-between">
          <a href="#home"><Logo dark={!scrolled} /></a>
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={`font-body text-sm transition-colors hover:text-primary ${scrolled ? 'text-ink/70' : 'text-white/85'}`}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#shop"
              className="magnetic-btn hidden sm:inline-flex items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30"
            >
              Shop tape <ArrowUpRight className="h-4 w-4" />
            </a>
            <CartButton dark={!scrolled} />
            <button
              onClick={() => setOpen(true)}
              className={`lg:hidden grid h-10 w-10 place-items-center rounded-full transition-colors ${scrolled ? 'bg-ink/5 text-ink' : 'bg-white/10 text-white'}`}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-deep/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Logo dark />
          <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col gap-2 px-6 pt-8">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display text-3xl font-bold text-white/90 py-3 border-b border-white/10"
              style={{ animation: open ? `rain-fadein 0.4s ease-out ${i * 0.06}s both` : 'none' }}
            >
              {l.label}
            </a>
          ))}
          <a href="#shop" onClick={() => setOpen(false)} className="mt-6 inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold">
            Shop the tape <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Cart drawer
---------------------------------------------------------------- */
function CartDrawer() {
  const { items, open, setOpen, setQty, remove, clear, total, count } = useCart()
  const [placed, setPlaced] = useState(false)
  const freeShip = total >= 35
  const shipping = freeShip || total === 0 ? 0 : 5
  const grand = total + shipping

  const checkout = () => {
    setPlaced(true)
    setTimeout(() => clear(), 300)
  }
  const close = () => {
    setOpen(false)
    setTimeout(() => setPlaced(false), 300)
  }

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-[70] bg-deep/50 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />
      <aside
        className={`fixed top-0 right-0 z-[80] h-full w-full max-w-md bg-surface shadow-2xl flex flex-col transition-transform duration-400 ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.25,0.46,0.45,0.94)' }}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-divider">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold">Your cart{count > 0 ? ` · ${count}` : ''}</h3>
          </div>
          <button onClick={close} className="grid h-9 w-9 place-items-center rounded-full bg-ink/5 hover:bg-ink/10" aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </div>

        {placed ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center px-8">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary mb-6 ring-pulse">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h4 className="font-display text-2xl font-bold mb-2">Order placed.</h4>
            <p className="text-muted max-w-xs">Ships within 24 hours — you'll get tracking by email. If it's important, you use tape.</p>
            <button onClick={close} className="magnetic-btn mt-8 bg-primary text-white px-6 py-3 rounded-full font-semibold">Keep shopping</button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center px-8">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-ink/5 text-muted mb-6"><ShoppingBag className="h-8 w-8" /></span>
            <h4 className="font-display text-xl font-bold mb-2">Your cart is empty</h4>
            <p className="text-muted mb-8 max-w-xs">Pick a pack to get started — free shipping over $35.</p>
            <a href="#shop" onClick={close} className="magnetic-btn bg-primary text-white px-6 py-3 rounded-full font-semibold">Shop packs</a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.map((i) => (
                <div key={i.id} className="flex gap-4 rounded-2xl border border-divider p-3">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="11.6" y="2" width="0.9" height="3" rx="0.4" fill="currentColor" /><rect x="3.4" y="10" width="4.3" height="11" rx="0.6" fill="currentColor" /><rect x="9.3" y="5" width="5.4" height="16" rx="0.8" fill="currentColor" /><rect x="16.3" y="12.5" width="4.3" height="8.5" rx="0.6" fill="currentColor" /><rect x="1.8" y="13.1" width="20.4" height="2.9" rx="0.9" fill="currentColor" fillOpacity="0.45" /></svg>
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display font-semibold leading-tight">{i.name}</p>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted mt-0.5">{i.unit}</p>
                      </div>
                      <button onClick={() => remove(i.id)} className="text-muted hover:text-primary" aria-label={`Remove ${i.name}`}><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-divider">
                        <button onClick={() => setQty(i.id, i.qty - 1)} className="grid h-8 w-8 place-items-center text-muted hover:text-primary" aria-label="Decrease quantity"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-7 text-center text-sm font-semibold tabular-nums">{i.qty}</span>
                        <button onClick={() => setQty(i.id, i.qty + 1)} className="grid h-8 w-8 place-items-center text-muted hover:text-primary" aria-label="Increase quantity"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <span className="font-display font-bold tabular-nums">${(i.price * i.qty).toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-divider px-6 py-5 space-y-3">
              <div className="flex items-center justify-between text-sm text-muted">
                <span>Subtotal</span><span className="tabular-nums text-ink font-medium">${total.toFixed(0)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>Shipping</span>
                <span className="tabular-nums text-ink font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>
              {!freeShip && (
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary-dark">Add ${(35 - total).toFixed(0)} for free shipping</p>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-divider">
                <span className="font-display font-bold">Total</span>
                <span className="font-display text-xl font-bold tabular-nums">${grand.toFixed(0)}</span>
              </div>
              <button onClick={checkout} className="magnetic-btn w-full inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold shadow-lg shadow-primary/30">
                Checkout <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center font-mono text-[10px] uppercase tracking-widest text-muted">Secure checkout · 30-day hold-or-refund</p>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-cta, .hero-meta, .hero-sub', { y: 24, opacity: 0, duration: 0.8, delay: 0.8, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.hero-inset', { x: 50, opacity: 0, duration: 1, delay: 0.9, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] overflow-hidden bg-deep">
      <img
        src="https://image.tmdb.org/t/p/w1280/oMKFQmoVgB69fyXfSMu0lGlHJP2.jpg"
        alt="A figure leaps toward a burning skyscraper above a vast city skyline"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover brightness-[0.55]"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/80 via-deep/40 to-deep/75" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-deep to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* Floating themed particles (tape squares) top-right */}
      <div className="pointer-events-none absolute top-28 right-10 hidden sm:block">
        {[
          { t: 0, l: 0, d: '0s', s: 14 },
          { t: 40, l: 60, d: '1.2s', s: 10 },
          { t: 90, l: 20, d: '0.6s', s: 18 },
          { t: 130, l: 80, d: '2s', s: 12 },
          { t: 70, l: 120, d: '1.6s', s: 8 },
        ].map((p, i) => (
          <span
            key={i}
            className="absolute rounded-[3px] bg-primary/70 animate-float"
            style={{ top: p.t, left: p.l, width: p.s, height: p.s, animationDelay: p.d, boxShadow: '0 0 18px rgba(249,115,22,0.45)' }}
          />
        ))}
      </div>

      {/* Skyscraper inset — grip metaphor (clearly labelled dramatization) */}
      <div className="hero-inset pointer-events-none absolute right-8 xl:right-16 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <div className="relative w-60 xl:w-72 rotate-3">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/60">
            <img
              src="https://image.tmdb.org/t/p/w500/52ml62vClzrlqvXZq2FEW6UF6c1.jpg"
              alt="Movie-style dramatization of a person gripping a skyscraper ledge"
              loading="lazy"
              decoding="async"
              className="h-80 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 rounded-full bg-deep/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/80">Dramatization</span>
          </div>
          <div className="absolute -bottom-5 -left-5 glass-dark rounded-2xl border border-white/15 px-4 py-3 shadow-xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">The idea</p>
            <p className="font-display text-sm font-semibold text-white leading-tight">Grip that<br />won't quit.</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-24 min-h-[100dvh] flex flex-col justify-end">
        <p className="hero-meta font-mono text-xs uppercase tracking-[0.25em] text-primary mb-6">
          Industrial mounting tape · built for the impossible
        </p>
        <h1 className="font-display text-[2.6rem] sm:text-6xl lg:text-8xl font-bold text-white tracking-tighter leading-[1.0] max-w-5xl">
          <span className="hero-line-1 block">If it's important,</span>
          <span className="hero-line-2 block font-serif italic font-medium text-primary-light">you use tape.</span>
        </h1>
        <p className="hero-sub mt-8 max-w-xl text-white/75 text-base sm:text-lg leading-relaxed">
          SKYHOLD grips drywall, tile, glass and brick with up to <span className="text-white font-semibold">15 lb of holding power per strip</span> — then peels away clean. No nails. No holes. No nerves.
        </p>

        {/* Prominent rating */}
        <div className="hero-cta mt-8 inline-flex w-fit max-w-full flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl glass-dark border border-white/15 px-4 py-3">
          <div className="flex items-center gap-2">
            <Stars />
            <span className="font-display text-lg font-bold text-white leading-none">4.9<span className="text-white/50 text-sm font-normal">/5</span></span>
          </div>
          <span className="hidden sm:block h-6 w-px bg-white/20" />
          <span className="text-white/75 text-sm"><span className="font-semibold text-white">8,400+</span> reviews</span>
        </div>

        <div className="hero-cta mt-8 flex flex-wrap gap-3">
          <a href="#shop" className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-full font-semibold shadow-lg shadow-primary/30">
            Shop SKYHOLD <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#process" className="magnetic-btn inline-flex items-center gap-2 glass-dark text-white px-6 py-3.5 rounded-full font-semibold border border-white/15">
            See how it works <ArrowDown className="h-4 w-4" />
          </a>
        </div>
        <div className="hero-meta mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-white/60 text-xs font-mono uppercase tracking-widest">
          <span className="flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-primary" /> Free shipping over $35</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> 30-day hold-or-refund</span>
          <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-primary" /> Ships in 24h</span>
        </div>
        <p className="hero-meta mt-6 max-w-xl text-[11px] leading-relaxed text-white/40">
          Cinematic dramatization for effect. SKYHOLD is rated to <span className="text-white/70">15 lb per strip</span> — great for frames, shelves and décor. Please don't dangle from it.
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Feature Card 1 — Surface / strength shuffler
---------------------------------------------------------------- */
function SurfaceShuffler() {
  const items = [
    { tag: 'Drywall', label: 'Painted walls & plasterboard', strength: 24, max: '15 lb' },
    { tag: 'Glass · Tile', label: 'Smooth, sealed surfaces', strength: 24, max: '20 lb' },
    { tag: 'Brick · Stone', label: 'Textured & outdoor walls', strength: 18, max: '12 lb' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-44 w-full">
      {stack.map((item, i) => {
        const offset = i
        const total = stack.length
        return (
          <div
            key={item.tag}
            style={{
              transform: `translate(${offset * 14}px, ${offset * 14}px) scale(${1 - offset * 0.05})`,
              zIndex: total - offset,
              opacity: 1 - offset * 0.25,
              transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
            }}
            className="absolute inset-0 bg-white border border-divider rounded-3xl p-5 shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-1 rounded-full">
                {item.tag}
              </span>
              <span className="font-mono text-xs text-muted">{item.max}</span>
            </div>
            <div className="mt-4 font-display text-lg font-semibold text-ink leading-tight">
              {item.label}
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              {Array.from({ length: 24 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-1 w-1 rounded-full"
                  style={{ background: idx < item.strength ? '#F97316' : '#E4E1DA' }}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 2 — Signature animation: BOND LAB (sparks on a girder)
---------------------------------------------------------------- */
function BondLab() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(48)

  const statuses = [
    { text: 'Bond applied · zone A', label: 'Applying', tone: 'primary' },
    { text: 'Curing · 24 h to full grip', label: 'Curing', tone: 'amber' },
    { text: 'Load test · 40 lb pull', label: 'Stress', tone: 'accent' },
    { text: 'Holding firm · no slip', label: 'Locked', tone: 'emerald' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % statuses.length
        if (statuses[next].label === 'Locked') setCount((c) => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  const sparks = [
    { left: '15%', delay: '0.0s', dur: '2.6s', size: 16 },
    { left: '26%', delay: '1.3s', dur: '3.0s', size: 12 },
    { left: '38%', delay: '0.6s', dur: '2.8s', size: 18 },
    { left: '50%', delay: '1.8s', dur: '2.4s', size: 13 },
    { left: '62%', delay: '0.9s', dur: '3.1s', size: 17 },
    { left: '74%', delay: '2.0s', dur: '2.7s', size: 12 },
    { left: '85%', delay: '0.4s', dur: '2.9s', size: 15 },
  ]
  const scatter = [
    { left: '24%', delay: '0.2s' },
    { left: '50%', delay: '1.0s' },
    { left: '76%', delay: '1.8s' },
  ]

  const status = statuses[statusIdx]
  const toneText =
    status.tone === 'emerald' ? 'text-emerald-400' :
    status.tone === 'amber' ? 'text-amber-300' :
    status.tone === 'accent' ? 'text-white' :
    'text-primary-light'
  const toneDot =
    status.tone === 'emerald' ? 'bg-emerald-400' :
    status.tone === 'amber' ? 'bg-amber-300' :
    status.tone === 'accent' ? 'bg-white' :
    'bg-primary'

  return (
    <div
      className="relative h-44 w-full rounded-3xl overflow-hidden border border-white/10"
      style={{ background: 'linear-gradient(180deg, #1F2937 0%, #15140F 100%)' }}
    >
      <div className="absolute -top-8 left-1/4 h-20 w-32 rounded-full bg-primary/20 blur-2xl" />
      <div className="absolute top-4 right-8 h-14 w-24 rounded-full bg-primary/10 blur-xl" />

      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <svg className="h-3.5 w-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
          </svg>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-light">Bond lab</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-white tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">tests passed</span>
        </div>
      </div>

      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <rect x="0" y="2" width="400" height="3" rx="1" fill="#F97316" fillOpacity="0.55" />
        <rect x="0" y="15" width="400" height="3" rx="1" fill="#F97316" fillOpacity="0.55" />
        <rect x="196" y="2" width="8" height="16" fill="#F97316" fillOpacity="0.3" />
        {[60, 152, 248, 340].map((x) => (
          <rect key={x} x={x - 3} y="4" width="6" height="12" rx="1" fill="#FB9A4B" fillOpacity="0.5" />
        ))}
      </svg>

      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {sparks.map((s, i) => (
          <svg
            key={i}
            className="absolute top-0"
            style={{
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animation: `rain-fall ${s.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${s.delay} infinite`,
              filter: 'drop-shadow(0 0 4px rgba(249,115,22,0.7))',
              transform: 'translateX(-50%)',
            }}
            viewBox="0 0 24 24"
          >
            <defs>
              <linearGradient id={`spark-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFE9D6" />
                <stop offset="50%" stopColor="#FB9A4B" />
                <stop offset="100%" stopColor="#C2540B" />
              </linearGradient>
            </defs>
            <path d="M12 0 L14 9 L24 12 L14 15 L12 24 L10 15 L0 12 L10 9 Z" fill={`url(#spark-${i})`} />
            <circle cx="12" cy="12" r="1.6" fill="#FFFFFF" />
          </svg>
        ))}
      </div>

      <svg className="absolute bottom-9 left-3 right-3 h-3" viewBox="0 0 200 12" preserveAspectRatio="none">
        <line x1="0" y1="6" x2="200" y2="6" stroke="#F97316" strokeOpacity="0.4" strokeWidth="1" />
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={i} x1={i * 10} y1="4" x2={i * 10 + 4} y2="9" stroke="#F97316" strokeOpacity="0.25" strokeWidth="0.8" />
        ))}
      </svg>

      <div className="absolute bottom-[34px] left-3 right-3 h-2">
        {scatter.map((r, i) => (
          <span
            key={i}
            className="absolute top-0 -translate-x-1/2 rounded-full border border-primary/60"
            style={{ left: r.left, width: '4px', height: '4px', animation: `rain-ripple 2.4s ease-out ${r.delay} infinite` }}
          />
        ))}
      </div>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone === 'accent' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span key={status.text} className={`font-mono text-[10px] truncate ${toneText}`} style={{ animation: 'rain-fadein 0.35s ease-out' }}>
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>
          {status.label}
        </span>
      </div>

      <style>{`
        @keyframes rain-fall {
          0%   { transform: translate(-50%, -10px); opacity: 0; }
          12%  { opacity: 1; }
          82%  { opacity: 1; }
          100% { transform: translate(-50%, 95px); opacity: 0; }
        }
        @keyframes rain-ripple {
          0%   { transform: translateX(-50%) scale(0.4); opacity: 0.9; }
          80%  { transform: translateX(-50%) scale(3.5); opacity: 0; }
          100% { transform: translateX(-50%) scale(3.5); opacity: 0; }
        }
        @keyframes rain-fadein {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 3 — Bond build meter (illustrative)
---------------------------------------------------------------- */
function BondMeter() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const interval = setInterval(() => setPct((p) => (p >= 100 ? 0 : p + 4)), 120)
    return () => clearInterval(interval)
  }, [])
  const stage = pct < 30 ? 'Tack on contact' : pct < 70 ? 'Bonding…' : pct < 100 ? 'Curing…' : 'Locked · full strength'
  return (
    <div className="relative h-44 w-full bg-white border border-divider rounded-3xl p-5 overflow-hidden flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Grip over 24h</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-0.5 rounded-full">{Math.min(pct, 100)}%</span>
      </div>
      <div className="flex items-end gap-1.5 h-20">
        {Array.from({ length: 16 }).map((_, i) => {
          const on = (i / 16) * 100 <= pct
          return <span key={i} className="flex-1 rounded-t-sm transition-all duration-150" style={{ height: `${30 + i * 4.4}%`, background: on ? '#F97316' : '#E4E1DA' }} />
        })}
      </div>
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${pct >= 100 ? 'bg-emerald-500' : 'bg-primary'}`} />
        <span className="font-mono text-[11px] text-ink/70">{stage}</span>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Features Section
---------------------------------------------------------------- */
function Features() {
  const sectionRef = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        immediateRender: false, clearProps: 'opacity,transform',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const cards = [
    {
      eyebrow: 'Surface-rated',
      title: 'Engineered for every wall',
      Comp: SurfaceShuffler,
      text: 'One tape, tuned for every surface in the building. Each pack lists the exact hold weight per surface — so you commit with total confidence.',
      bullets: ['Drywall, glass, tile, brick & wood', 'Up to 15 lb per strip'],
    },
    {
      eyebrow: 'Bond strength',
      title: 'Tested until it locks',
      Comp: BondLab,
      text: 'A high-tack acrylic core grabs on contact and keeps building strength for 24 hours — then it simply does not let go.',
      bullets: ['Pull-tested to 40 lb', 'Waterproof & temperature-proof'],
    },
    {
      eyebrow: 'Builds in 24h',
      title: 'Grabs now, locks later',
      Comp: BondMeter,
      text: 'Tacky on contact so you can line things up, then the bond keeps building to full strength over the first day.',
      bullets: ['Instant tack, 24h full cure', 'Reposition-friendly at first'],
    },
  ]

  return (
    <section id="features" ref={sectionRef} className="relative py-28 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark mb-4">Why it holds</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter text-balance">
            Hangs on <span className="font-serif italic font-medium text-primary">for dear life.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {cards.map((c) => (
            <div key={c.title} className="feature-card flex flex-col h-full rounded-3xl bg-surface border border-divider p-6 sm:p-8 lift-on-hover shadow-sm">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-dark mb-2">{c.eyebrow}</p>
              <h3 className="font-display text-xl font-semibold mb-5">{c.title}</h3>
              <c.Comp />
              <p className="mt-6 text-muted text-sm leading-relaxed">{c.text}</p>
              <ul className="mt-4 space-y-2">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-ink/80">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ end, suffix = '', duration = 1600 }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    if (prefersReducedMotion) { setValue(end); return }
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const startTs = performance.now()
        const tick = (now) => {
          const t = Math.min(1, (now - startTs) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setValue(Math.round(end * eased))
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration])
  return <span ref={ref} className="tabular-nums">{value}{suffix}</span>
}

/* ----------------------------------------------------------------
   Pillars
---------------------------------------------------------------- */
function Pillars() {
  const pillars = [
    { eyebrow: 'Holding power', end: 15, suffix: ' lb', desc: "Per single strip on drywall. Stack strips for shelves, mirrors and the loads you don't want to think twice about." },
    { eyebrow: 'Floors conquered', end: 84, suffix: 'K+', desc: 'Orders shipped to renters, decorators and trades who never want to patch a hole — or trust a nail — again.' },
    { eyebrow: 'Would buy again', end: 98, suffix: '%', desc: 'Of customers say SKYHOLD held exactly as promised — and came off just as cleanly.' },
  ]
  return (
    <section id="approach" className="relative py-28 sm:py-32 overflow-hidden">
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-3 lg:divide-x divide-divider">
          {pillars.map((p) => (
            <div key={p.eyebrow} className="px-0 lg:px-10 py-8 lg:py-0 first:lg:pl-0 last:lg:pr-0">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark mb-4">{p.eyebrow}</p>
              <div className="font-display text-6xl sm:text-7xl font-bold tracking-tight gradient-text leading-[1.15] pt-1 pb-2">
                <CountUp end={p.end} suffix={p.suffix} />
              </div>
              <div className="relative h-px w-full overflow-hidden my-5 bg-divider">
                <span className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent" style={{ animation: 'pillar-sweep 3s ease-in-out infinite' }} />
              </div>
              <p className="text-muted text-sm leading-relaxed max-w-xs">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes pillar-sweep {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(200%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — sticky stack (how to use)
---------------------------------------------------------------- */
function Protocol() {
  const ref = useRef(null)
  const steps = [
    {
      n: '01', eyebrow: 'Recon', title: 'Clean & peel',
      text: 'Wipe the surface with rubbing alcohol and let it dry. Cut the strip to length, then peel the red liner from one side. Know your ledge before you trust it.',
      bullets: ['Works on clean, dry, flat surfaces', 'Scissors are the only tool you need'],
      img: 'https://image.tmdb.org/t/p/w780/deiyoo66L1dwWvwoaMRqEvj1Hqi.jpg',
    },
    {
      n: '02', eyebrow: 'Commit', title: 'Press & hold',
      text: 'Stick the tape to your item, peel the second liner, line up your spot and press hard for 30 full seconds. No half measures — commit and the bond commits back.',
      bullets: ['Firm pressure builds the bond', 'Reposition-friendly for the first few seconds'],
      img: 'https://image.tmdb.org/t/p/w780/n5p2jk8NBau8K1Usz5t1wkG4ezV.jpg',
    },
    {
      n: '03', eyebrow: 'Land it', title: 'Stick the landing',
      text: 'Give it 24 hours to reach full strength, then load it up with total confidence. When you move out, pull the tab slowly down the wall — no holes, no marks, no trace you were ever there.',
      bullets: ['Full grip in 24 hours', 'Removes clean, leaves no residue'],
      img: 'https://image.tmdb.org/t/p/w780/eR8UykSwhXZ8vRirb5WTa1KY0Zo.jpg',
    },
  ]

  useEffect(() => {
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scrollTrigger: { trigger: card, start: 'top top+=100', end: '+=500', scrub: 1 },
          scale: 0.92, filter: 'blur(6px) saturate(0.7)', opacity: 0.5, ease: 'none',
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={ref} className="relative bg-background py-28 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark mb-4">How it works</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter text-balance">
            Three steps. <span className="font-serif italic font-medium text-primary">Don't look down.</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-16">Imagery dramatized for effect · real grip: up to 15 lb per strip</p>
        <div className="relative">
          {steps.map((s) => (
            <div key={s.n} className="protocol-card sticky top-24 mb-8" style={{ willChange: 'transform' }}>
              <div className="grid lg:grid-cols-5 gap-6 lg:gap-10 rounded-4xl bg-surface border border-divider p-6 sm:p-10 shadow-lg shadow-black/5 overflow-hidden">
                <div className="lg:col-span-3 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-display text-5xl font-bold text-primary/20">{s.n}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">{s.eyebrow}</span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">{s.title}</h3>
                  <p className="text-muted leading-relaxed max-w-md mb-6">{s.text}</p>
                  <ul className="space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-sm text-ink/80">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/10"><CheckCircle2 className="h-3.5 w-3.5 text-primary" /></span> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-2">
                  <div className="relative h-48 lg:h-full min-h-[180px] rounded-3xl overflow-hidden bg-deep">
                    <img src={s.img} alt={`${s.title} — dramatized illustration`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep/50 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   ServicesGrid — use cases
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
        immediateRender: false, clearProps: 'opacity,transform',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={ref} className="bg-deep text-white py-28 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">What you can mount</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter text-white text-balance">
            One roll. <span className="font-serif italic font-medium text-primary-light">A hundred floors.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10">
          {SERVICES.map((s) => (
            <div key={s.title} className="svc-tile group flex flex-col h-full bg-deep p-8 sm:p-10 transition-colors hover:bg-white/[0.03]">
              <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary mb-6 transition-transform group-hover:scale-110">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <a href="#shop" className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-full font-semibold shadow-lg shadow-primary/30">
            Shop the packs <ArrowUpRight className="h-4 w-4" />
          </a>
          <span className="font-mono text-xs uppercase tracking-widest text-white/40">16 ft per roll · cut to any length</span>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Pricing / Shop  (working add-to-cart)
---------------------------------------------------------------- */
function Pricing() {
  const { add } = useCart()
  const [added, setAdded] = useState(null)
  const onAdd = (p) => {
    add(p)
    setAdded(p.id)
    setTimeout(() => setAdded((a) => (a === p.id ? null : a)), 1500)
  }

  return (
    <section id="shop" className="relative py-28 sm:py-32 bg-background overflow-hidden">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark mb-4">Buy now · free shipping over $35</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter text-balance mb-5">
            Pick your pack. <span className="font-serif italic font-medium text-primary">Press buy.</span>
          </h2>
          <div className="inline-flex items-center gap-2.5">
            <Stars />
            <span className="text-sm text-muted"><span className="font-bold text-ink">4.9/5</span> from 8,400+ buyers</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRODUCTS.map((p) => {
            const featured = p.id === 'triple'
            return (
              <div
                key={p.id}
                className={`relative flex flex-col h-full rounded-3xl bg-surface p-7 sm:p-8 shadow-sm transition-transform lift-on-hover ${featured ? 'border-2 border-primary md:-translate-y-2 shadow-lg shadow-primary/10' : 'border border-divider'}`}
              >
                {p.badge && (
                  <span className={`absolute -top-3 left-7 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest shadow ${featured ? 'bg-primary text-white' : 'bg-ink text-white'}`}>
                    {p.badge}
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted mt-1">{p.unit}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold tracking-tight leading-none">${p.price}</span>
                  <span className="text-muted text-sm mb-1">/ pack</span>
                </div>
                <p className="mt-4 text-muted text-sm leading-relaxed">{p.blurb}</p>
                <ul className="mt-5 space-y-2.5 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-ink/80">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onAdd(p)}
                  className={`magnetic-btn mt-auto w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold transition-colors ${
                    featured ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-ink text-white hover:bg-accent-dark'
                  }`}
                >
                  {added === p.id ? <>Added <CheckCircle2 className="h-4 w-4" /></> : <>Add to cart <Plus className="h-4 w-4" /></>}
                </button>
              </div>
            )
          })}
        </div>

        <p className="mt-10 text-sm text-muted">
          Buying for a big job or reselling? <a href="#contact" className="font-semibold text-primary-dark underline underline-offset-2">Get a bulk &amp; trade quote →</a>
        </p>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   TrustSignals
---------------------------------------------------------------- */
function TrustSignals() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setShown(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const badges = [
    { icon: ShieldCheck, title: '30-day hold-or-refund', text: 'If it does not hold the way we promise, send it back for a full refund — even opened.' },
    { icon: Award, title: 'Independently load-tested', text: 'Rated to 15 lb per strip and pull-tested to 40 lb in third-party lab conditions.' },
    { icon: Truck, title: 'Ships in 24 hours', text: 'Free carbon-neutral shipping on orders over $35, dispatched the same business day.' },
  ]

  return (
    <section ref={ref} className="py-24 sm:py-28">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-3 gap-6">
          {badges.map((b, i) => (
            <div
              key={b.title}
              className="rounded-2xl bg-surface border border-divider p-7 shadow-sm lift-on-hover"
              style={{ opacity: shown ? 1 : 0, transform: shown ? 'translateY(0)' : 'translateY(24px)', transition: `all 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.12}s` }}
            >
              <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary mb-5">
                <b.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-semibold mb-2">{b.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   ContactForm — bulk & trade enquiries (not checkout)
---------------------------------------------------------------- */
function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{label}</span>
      <input
        {...props}
        className="mt-2 w-full rounded-2xl border border-divider bg-background px-4 py-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </label>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [files, setFiles] = useState([])

  const onSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }
  const addFiles = (incoming) => {
    const list = [...incoming].filter((f) => f.type.startsWith('image/')).slice(0, 5 - files.length)
    setFiles((prev) => [...prev, ...list.map((f) => ({ file: f, url: URL.createObjectURL(f) }))])
  }
  const onDrop = (e) => { e.preventDefault(); addFiles(e.dataTransfer.files) }
  const onPick = (e) => addFiles(e.target.files)
  const removeFile = (i) => setFiles((prev) => prev.filter((_, idx) => idx !== i))

  const contacts = [
    { icon: Mail, label: 'Email', value: 'hello@skyholdtape.com', href: 'mailto:hello@skyholdtape.com' },
    { icon: MapPin, label: 'Ships from', value: 'Portland, OR · nationwide', href: null },
    { icon: Clock, label: 'Support hours', value: 'Mon–Fri · 9am–6pm PT', href: null },
  ]

  return (
    <section id="contact" className="bg-background py-28 sm:py-32 border-t border-divider">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark mb-4">Bulk &amp; trade enquiries</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter text-balance mb-6">
              Big job? <span className="font-serif italic font-medium text-primary">Send us your wall.</span>
            </h2>
            <p className="text-muted leading-relaxed mb-6 max-w-md">
              This form is for bulk orders, trade pricing and questions — not checkout. Snap a photo of what you're mounting and we'll spec the right quantity and quote you.
            </p>
            <a href="#shop" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-divider bg-surface px-5 py-3 text-sm font-semibold text-ink shadow-sm hover:border-primary transition-colors mb-10">
              <ShoppingBag className="h-4 w-4 text-primary shrink-0" /> Just want a pack? <span className="text-primary-dark">Shop now →</span>
            </a>
            <div className="space-y-4">
              {contacts.map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary shrink-0"><c.icon className="h-5 w-5" /></span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted">{c.label}</p>
                    {c.href ? <a href={c.href} className="font-medium text-ink hover:text-primary transition-colors">{c.value}</a> : <p className="font-medium text-ink">{c.value}</p>}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-10 text-xs text-muted/80 leading-relaxed max-w-sm">
              Your details are only used to answer your enquiry. We never sell your data — see our <Link to="/privacy" className="underline text-primary-dark">Privacy Policy</Link>.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-4xl bg-surface border border-divider p-6 sm:p-10 shadow-lg shadow-black/5">
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary mb-6 ring-pulse">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="font-display text-2xl font-bold mb-2">Thanks — we're on it.</h3>
                  <p className="text-muted max-w-sm">We'll reply within one business day with a pack recommendation and a quote. If it's important, you use tape.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name" name="name" type="text" placeholder="Alex Carter" required />
                    <Field label="Email" name="email" type="email" placeholder="alex@email.com" required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Phone (optional)" name="phone" type="tel" placeholder="(555) 012 3456" />
                    <Field label="Zip / postcode" name="zip" type="text" placeholder="97201" />
                  </div>
                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">What are you mounting?</span>
                    <textarea
                      name="message" rows={5} placeholder="e.g. 200 acoustic panels (~3 lb each) across an office fit-out — need trade pricing."
                      className="mt-2 w-full rounded-2xl border border-divider bg-background px-4 py-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                    />
                  </label>

                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={onDrop}
                    className="rounded-2xl border-2 border-dashed border-divider hover:border-primary/50 transition-colors p-6 text-center"
                  >
                    <label className="cursor-pointer">
                      <input type="file" accept="image/*" multiple className="hidden" onChange={onPick} />
                      <span className="grid h-11 w-11 mx-auto place-items-center rounded-2xl bg-primary/10 text-primary mb-3"><Upload className="h-5 w-5" /></span>
                      <p className="text-sm text-ink/80"><span className="text-primary-dark font-semibold">Add a photo</span> of your wall or item</p>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted mt-1">Drag &amp; drop · up to 5 images</p>
                    </label>
                    {files.length > 0 && (
                      <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
                        {files.map((f, i) => (
                          <li key={i} className="relative group rounded-xl overflow-hidden border border-divider">
                            <img src={f.url} alt={f.file.name} className="h-20 w-full object-cover" />
                            <button type="button" onClick={() => removeFile(i)} className="absolute top-1 right-1 grid h-6 w-6 place-items-center rounded-full bg-deep/70 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Remove image"><Trash2 className="h-3.5 w-3.5" /></button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="magnetic-btn w-full inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold shadow-lg shadow-primary/30 disabled:opacity-70"
                  >
                    {status === 'sending' ? 'Sending…' : <>Send it over <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="bg-deep text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10">
          <div className="col-span-2 lg:col-span-2">
            <Logo dark />
            <p className="mt-5 text-white/55 text-sm leading-relaxed max-w-xs">
              Heavy-duty double-sided mounting tape for renters, decorators and trades. If it's important, you use tape.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5">
              <span className="relative h-2 w-2 rounded-full bg-emerald-400">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">In stock · ships in 24h</span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">Shop</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              {['Single roll', '3-Pack value', 'Pro Bundle', 'Outdoor grade'].map((l) => (
                <li key={l}><a href="#shop" className="hover:text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">Learn</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href="#process" className="hover:text-primary transition-colors">How it works</a></li>
              <li><a href="#approach" className="hover:text-primary transition-colors">Holding strength</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">Why SKYHOLD</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Bulk &amp; trade</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">Contact</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href="mailto:hello@skyholdtape.com" className="hover:text-primary transition-colors">hello@skyholdtape.com</a></li>
              <li>Portland, OR</li>
              <li>Mon–Fri · 9am–6pm PT</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/40">© {new Date().getFullYear()} SKYHOLD. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm text-white/60">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms &amp; Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(id)
  }, [])

  return (
    <CartProvider>
      <div className="relative">
        <div className="noise-overlay" />
        <Navbar />
        <CartDrawer />
        <main>
          <Hero />
          <Features />
          <Pillars />
          <Protocol />
          <ServicesGrid />
          <Pricing />
          <TrustSignals />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
