import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import { Card, Button } from '@/components/ui'
import { Reveal } from '@/components/common/Reveal'

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <section className="section-rule bg-surface">
        <div className="mx-auto grid max-w-shell gap-8 px-4 py-14 sm:px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:py-16">
          <div className="animate-fade-up">
            <span className="eyebrow">About Brainiac</span>
            <h1 className="display-heading mt-4 text-[2.25rem] sm:text-[2.75rem]">A professional network built for ideas that need people.</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              Brainiac is a Nigeria-first platform for sharing professional insight, publishing business ideas and discovering real opportunities to collaborate. We believe good ideas should not die in private chats or get buried under noisy feeds.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/signup"><Button>Join Brainiac <ArrowRight className="h-4 w-4" /></Button></Link>
              <Link to="/how-it-works"><Button variant="outline">How it works</Button></Link>
            </div>
          </div>
          <div className="editorial-frame relative overflow-hidden rounded-[22px] border border-line shadow-elevated">
            <img src="/images/founders.jpg" alt="Nigerian founders collaborating in a bright Lagos workspace" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-shell px-4 py-14 sm:px-5 lg:py-16">
        <Reveal>
          <span className="eyebrow">Our principles</span>
          <h2 className="section-heading mt-4 text-2xl">Focused, transparent and built for real collaboration.</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            { title: 'Our focus', body: 'Help Nigerian professionals, founders and operators connect around practical opportunities — from fintech and agritech to logistics, health, energy and education.' },
            { title: 'What makes us different', body: 'Brainiac separates everyday professional posts from structured idea listings, so opportunities are easy to publish, discover and act on.' },
            { title: 'How we operate', body: 'Brainiac is free to use. We do not charge commissions or transaction fees. Users negotiate and complete agreements independently.' },
            { title: 'Built responsibly', body: 'We encourage clear communication, respectful collaboration and transparent sponsored content. Brainiac does not automatically protect intellectual property or guarantee funding.' },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <Card className="card-interactive h-full p-6 sm:p-7">
                <span className="eyebrow">0{index + 1}</span>
                <h3 className="mt-3 text-lg font-bold tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="soft-panel editorial-frame mt-6 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <p className="text-sm font-semibold text-ink">Independent by design</p>
                <p className="mt-1 text-sm leading-6 text-muted">Brainiac helps people find each other; agreements, fees and delivery are handled directly between members.</p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-brand-ink shadow-sm"><Sparkles className="h-3.5 w-3.5" /> No commissions</span>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
