import { Link } from 'react-router-dom'
import { ArrowRight, PenSquare, Lightbulb, Search, Handshake } from 'lucide-react'
import { Card, Button } from '@/components/ui'
import { Reveal } from '@/components/common/Reveal'

const steps = [
  { icon: PenSquare, title: 'Share what you know', body: 'Post insights, lessons and professional perspectives to build credibility and contribute to the community.' },
  { icon: Lightbulb, title: 'Publish an idea', body: 'Use the structured idea form to explain the problem, solution, stage and the kind of collaboration you need.' },
  { icon: Search, title: 'Get discovered', body: 'People find ideas through the marketplace, search, filters and recommendations tailored to skills and interests.' },
  { icon: Handshake, title: 'Connect and collaborate', body: 'Start a conversation, discuss fit and agree terms directly. Brainiac does not sit in the middle of deals.' },
]

export default function HowItWorksPage() {
  return (
    <div className="overflow-x-clip">
      <section className="section-rule bg-surface">
        <div className="mx-auto grid max-w-shell gap-8 px-4 py-14 sm:px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:py-16">
          <div className="animate-fade-up">
            <span className="eyebrow">How it works</span>
            <h1 className="display-heading mt-4 text-[2.25rem] sm:text-[2.75rem]">Simple tools for serious collaboration.</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">Brainiac gives you two clear ways to show up: share posts for everyday insight, or publish ideas when you want collaborators, partners or investors to find an opportunity.</p>
          </div>
          <div className="editorial-frame overflow-hidden rounded-[22px] border border-line shadow-elevated">
            <img src="/images/boardroom.jpg" alt="Nigerian business team discussing a shared opportunity in Lagos" className="aspect-[16/10] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-shell px-4 py-14 sm:px-5 lg:py-16">
        <span className="eyebrow">Four steps</span>
        <h2 className="section-heading mt-4 text-2xl">From first post to real collaboration.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 60}>
              <Card className="card-interactive h-full p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand"><step.icon className="h-5 w-5" /></div>
                  <span className="eyebrow">Step 0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{step.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Card className="mt-6 p-6 sm:p-7">
            <h2 className="text-lg font-bold tracking-[-0.02em] text-ink">A note on trust and responsibility</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">Brainiac is a discovery and communication platform. It does not automatically protect intellectual property, verify every claim, guarantee funding, or manage private transactions. Share responsibly and use written agreements when collaborating.</p>
            <Link to="/signup" className="mt-5 inline-flex"><Button>Get started <ArrowRight className="h-4 w-4" /></Button></Link>
          </Card>
        </Reveal>
      </section>
    </div>
  )
}
