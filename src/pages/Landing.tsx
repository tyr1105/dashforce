import { Link } from 'react-router-dom'
import {
  Zap, ArrowRight, Check, Star, ChevronDown,
  Code, Palette, Layers, Smartphone, Lock, Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { features, testimonials, pricingPlans, faqItems } from '../data/mockData'

const iconMap: Record<string, React.ReactNode> = {
  zap: <Zap className="w-5 h-5" />,
  palette: <Palette className="w-5 h-5" />,
  code: <Code className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
  smartphone: <Smartphone className="w-5 h-5" />,
  lock: <Lock className="w-5 h-5" />,
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-[var(--color-dark-950)] light:bg-white text-[var(--color-dark-100)] light:text-gray-900 overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-transparent bg-[var(--color-dark-950)]/80 light:bg-white/80 backdrop-blur-xl border-[var(--color-dark-700)] light:border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg gradient-bg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">DashForce</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-[var(--color-dark-300)] light:text-gray-500 hover:text-[var(--color-dark-100)] light:hover:text-gray-900 transition-colors">Features</a>
            <a href="#preview" className="text-sm text-[var(--color-dark-300)] light:text-gray-500 hover:text-[var(--color-dark-100)] light:hover:text-gray-900 transition-colors">Preview</a>
            <a href="#pricing" className="text-sm text-[var(--color-dark-300)] light:text-gray-500 hover:text-[var(--color-dark-100)] light:hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#faq" className="text-sm text-[var(--color-dark-300)] light:text-gray-500 hover:text-[var(--color-dark-100)] light:hover:text-gray-900 transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="text-sm font-medium text-[var(--color-dark-300)] light:text-gray-500 hover:text-[var(--color-dark-100)] light:hover:text-gray-900 transition-colors"
            >
              Demo
            </Link>
            <a
              href="#"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium gradient-bg text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all hover:-translate-y-0.5"
            >
              Buy Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background gradient effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent-500/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-violet-500/8 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-500/20 bg-accent-500/5 text-accent-400 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            Premium React Admin Dashboard
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight animate-fade-in" style={{ animationDelay: '100ms' }}>
            Ship your SaaS dashboard{' '}
            <span className="gradient-text">in hours,</span>
            <br />
            not weeks
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[var(--color-dark-300)] light:text-gray-500 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '200ms' }}>
            DashForce is a premium, production-ready admin dashboard template built with React 19, TypeScript, and Tailwind CSS 4. Stop building from scratch.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold gradient-bg text-white shadow-xl shadow-accent-500/25 hover:shadow-accent-500/40 transition-all hover:-translate-y-0.5"
            >
              Get DashForce — $79
              <ArrowRight className="w-5 h-5" />
            </a>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold 
                border border-[var(--color-dark-600)] light:border-gray-300 
                text-[var(--color-dark-200)] light:text-gray-700
                hover:border-accent-500/40 hover:text-[var(--color-dark-100)] light:hover:border-accent-500/40
                transition-all"
            >
              <Sparkles className="w-5 h-5" />
              Live Demo
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-[var(--color-dark-400)] light:text-gray-400 animate-fade-in" style={{ animationDelay: '400ms' }}>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> Lifetime updates</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> 10+ pages</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> Clean TypeScript</span>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section id="preview" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Glow behind preview */}
            <div className="absolute -inset-4 bg-gradient-to-r from-accent-500/10 via-violet-500/10 to-accent-500/10 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden border border-[var(--color-dark-700)] light:border-gray-200 shadow-2xl">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[var(--color-dark-900)] light:bg-gray-100 border-b border-[var(--color-dark-700)] light:border-gray-200">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 rounded-md bg-[var(--color-dark-800)] light:bg-gray-200 text-xs text-[var(--color-dark-400)] light:text-gray-500">
                    dashforce.dev/dashboard
                  </div>
                </div>
              </div>
              {/* Preview content - gradient placeholder */}
              <div className="aspect-[16/9] bg-gradient-to-br from-[var(--color-dark-900)] via-[var(--color-dark-800)] to-[var(--color-dark-900)] light:from-gray-50 light:via-gray-100 light:to-gray-50 relative overflow-hidden">
                {/* Simulated sidebar */}
                <div className="absolute left-0 top-0 bottom-0 w-48 bg-[var(--color-dark-800)]/80 light:bg-white/80 border-r border-[var(--color-dark-700)] light:border-gray-200 p-4 hidden sm:block">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-7 h-7 rounded-md gradient-bg" />
                    <div className="h-3 w-20 rounded bg-[var(--color-dark-600)] light:bg-gray-200" />
                  </div>
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded-lg mb-1 ${i === 1 ? 'gradient-bg' : ''}`}>
                      <div className={`w-4 h-4 rounded ${i === 1 ? 'bg-white/30' : 'bg-[var(--color-dark-600)] light:bg-gray-200'}`} />
                      <div className={`h-2 rounded ${i === 1 ? 'w-14 bg-white/50' : 'w-16 bg-[var(--color-dark-600)] light:bg-gray-200'}`} />
                    </div>
                  ))}
                </div>
                {/* Simulated main content */}
                <div className="sm:ml-48 p-6">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {['#6366f1', '#8b5cf6', '#a78bfa', '#6366f1'].map((_, i) => (
                      <div key={i} className="rounded-xl bg-[var(--color-dark-800)]/60 light:bg-white/60 p-4 border border-[var(--color-dark-700)]/50 light:border-gray-200/50">
                        <div className="h-2 w-12 rounded bg-[var(--color-dark-600)] light:bg-gray-200 mb-3" />
                        <div className="h-4 w-16 rounded bg-[var(--color-dark-500)] light:bg-gray-300 mb-2" />
                        <div className="h-2 w-10 rounded bg-emerald-500/30" />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[var(--color-dark-800)]/60 light:bg-white/60 p-4 h-40 border border-[var(--color-dark-700)]/50 light:border-gray-200/50 flex items-end gap-1 px-6">
                      {[40, 55, 35, 60, 80, 65, 90, 70, 85, 95, 75, 88].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: `linear-gradient(to top, #6366f1, #8b5cf6)`, opacity: 0.7 }} />
                      ))}
                    </div>
                    <div className="rounded-xl bg-[var(--color-dark-800)]/60 light:bg-white/60 p-4 h-40 border border-[var(--color-dark-700)]/50 light:border-gray-200/50 flex items-end gap-1 px-6">
                      {[30, 45, 60, 40, 70, 55, 80, 65, 50, 75, 90, 60].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: `linear-gradient(to top, #6366f1, #a78bfa)`, opacity: 0.7 }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Everything you need to{' '}
              <span className="gradient-text">ship fast</span>
            </h2>
            <p className="mt-4 text-lg text-[var(--color-dark-300)] light:text-gray-500 max-w-2xl mx-auto">
              DashForce comes packed with premium components, beautiful design, and clean code that's ready for production.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <div
                key={i}
                className="group glass glass-hover rounded-xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent-500/10 text-accent-400 mb-4 group-hover:bg-accent-500/20 transition-colors">
                  {iconMap[feat.icon]}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-[var(--color-dark-100)] light:text-gray-900">{feat.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--color-dark-300)] light:text-gray-500">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-[var(--color-dark-900)]/50 light:bg-gray-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Loved by <span className="gradient-text">developers</span>
            </h2>
            <p className="mt-4 text-lg text-[var(--color-dark-300)] light:text-gray-500">
              See what our customers are saying about DashForce.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass glass-hover rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-dark-200)] light:text-gray-600 mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-dark-100)] light:text-gray-900">{t.name}</p>
                    <p className="text-xs text-[var(--color-dark-400)] light:text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Simple, <span className="gradient-text">transparent</span> pricing
            </h2>
            <p className="mt-4 text-lg text-[var(--color-dark-300)] light:text-gray-500 max-w-2xl mx-auto">
              One-time payment. No subscriptions. Lifetime updates included.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  plan.highlighted
                    ? 'gradient-bg text-white shadow-2xl shadow-accent-500/20'
                    : 'glass glass-hover'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-accent-600 text-xs font-bold">
                    MOST POPULAR
                  </div>
                )}
                <h3 className={`text-lg font-semibold ${plan.highlighted ? 'text-white' : 'text-[var(--color-dark-100)] light:text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mt-1 ${plan.highlighted ? 'text-white/70' : 'text-[var(--color-dark-400)] light:text-gray-500'}`}>
                  {plan.description}
                </p>
                <div className="mt-6 mb-6">
                  <span className={`text-5xl font-extrabold tracking-tight ${plan.highlighted ? 'text-white' : 'text-[var(--color-dark-100)] light:text-gray-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ml-1 ${plan.highlighted ? 'text-white/60' : 'text-[var(--color-dark-400)] light:text-gray-500'}`}>
                    one-time
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <Check className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? 'text-white/80' : 'text-emerald-400'}`} />
                      <span className={plan.highlighted ? 'text-white/90' : 'text-[var(--color-dark-200)] light:text-gray-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                    plan.highlighted
                      ? 'bg-white text-accent-600 hover:bg-white/90 shadow-lg'
                      : 'gradient-bg text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 bg-[var(--color-dark-900)]/50 light:bg-gray-50/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently asked <span className="gradient-text">questions</span>
            </h2>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <FAQItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative rounded-3xl overflow-hidden p-12 sm:p-16">
            <div className="absolute inset-0 gradient-bg opacity-90" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Ready to ship your dashboard?
              </h2>
              <p className="mt-4 text-lg text-white/70 max-w-xl mx-auto">
                Join hundreds of developers who've already saved weeks of work with DashForce.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold bg-white text-accent-600 shadow-xl hover:bg-white/90 transition-all hover:-translate-y-0.5"
                >
                  Buy DashForce — $79
                  <ArrowRight className="w-5 h-5" />
                </a>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold text-white border border-white/30 hover:bg-white/10 transition-all"
                >
                  View Live Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-dark-700)] light:border-gray-200 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg gradient-bg">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-semibold">DashForce</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-[var(--color-dark-400)] light:text-gray-500">
              <a href="#features" className="hover:text-[var(--color-dark-200)] light:hover:text-gray-700 transition-colors">Features</a>
              <a href="#pricing" className="hover:text-[var(--color-dark-200)] light:hover:text-gray-700 transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-[var(--color-dark-200)] light:hover:text-gray-700 transition-colors">FAQ</a>
              <Link to="/dashboard" className="hover:text-[var(--color-dark-200)] light:hover:text-gray-700 transition-colors">Demo</Link>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[var(--color-dark-400)] light:text-gray-400 hover:text-[var(--color-dark-200)] light:hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="text-[var(--color-dark-400)] light:text-gray-400 hover:text-[var(--color-dark-200)] light:hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-[var(--color-dark-700)] light:border-gray-200 text-center text-sm text-[var(--color-dark-400)] light:text-gray-400">
            © {new Date().getFullYear()} DashForce. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="glass rounded-xl overflow-hidden transition-all">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full p-5 text-left"
      >
        <span className="text-sm font-semibold text-[var(--color-dark-100)] light:text-gray-900">{question}</span>
        <ChevronDown className={`w-5 h-5 text-[var(--color-dark-400)] light:text-gray-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--color-dark-300)] light:text-gray-500">{answer}</p>
      </div>
    </div>
  )
}
