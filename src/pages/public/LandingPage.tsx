import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Banknote, BriefcaseBusiness, Building2, CheckCircle2, Compass, Globe2, Lightbulb, MapPin, MessageSquare, Search, ShieldCheck, Smartphone, Sparkles, Users } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import { Reveal } from '@/components/common/Reveal'
import { formatNaira } from '@/lib/utils'

const sampleIdeas = [
  { category: 'Agritech', title: 'Shared solar cold-chain hubs for smallholder farmers', location: 'Zaria, Kaduna', need: 'Investor · Developer', amount: 18_000_000 },
  { category: 'Logistics', title: 'Verified last-mile dispatch cooperative for South-East SMEs', location: 'Onitsha, Anambra', need: 'Co-founder · Developer', amount: 12_000_000 },
  { category: 'Clean Energy', title: 'Community mini-grid kits for roadside businesses', location: 'Abeokuta, Ogun', need: 'Investor · Distribution', amount: 40_000_000 },
]

const cities = ['Lagos', 'Abuja', 'Kano', 'Ibadan', 'Port Harcourt', 'Enugu']

export default function LandingPage() {
  return (
    <div className="overflow-x-clip bg-canvas">
      {/* HERO */}
      <section className="relative border-b border-dashed border-line-strong bg-surface">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_70%_60%_at_70%_0%,rgba(37,99,235,0.10),transparent_65%)]" />
        <div className="mx-auto max-w-shell px-4 pb-10 pt-10 sm:px-5 sm:pb-14 sm:pt-14 lg:px-6 lg:pb-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
            <div className="animate-fade-up">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> Nigeria-first professional network</span>
                <span className="hidden h-px flex-1 bg-line-strong sm:block" />
                <span className="eyebrow hidden sm:inline-flex">Ideas / People / Opportunity</span>
              </div>
              <h1 className="mt-7 max-w-[980px] text-[2.5rem] font-bold leading-[0.96] tracking-[-0.055em] text-ink sm:text-[3.8rem] lg:text-[5rem] xl:text-[5.6rem]">
                Where Nigerian
                <span className="mt-1 block text-brand">ideas meet</span>
                <span className="mt-1 block">the people who can build them.</span>
              </h1>
            </div>
            <div className="animate-fade-up lg:pb-3" style={{ animationDelay: '90ms' }}>
              <p className="max-w-xl text-base leading-8 text-muted sm:text-[17px]">
                Brainiac is a professional space to share insights, publish business ideas, and connect with collaborators, developers and investors — without fees, commissions or gatekeeping.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/signup"><Button size="lg" className="px-6">Create your account <ArrowRight className="h-4 w-4" /></Button></Link>
                <Link to="/how-it-works"><Button size="lg" variant="outline" className="px-5">See how it works</Button></Link>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-dashed border-line-strong pt-5 text-xs font-medium text-muted sm:text-sm">
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand" /> Free to use</span>
                <span className="inline-flex items-center gap-2"><BriefcaseBusiness className="h-4 w-4 text-brand" /> Built for professionals</span>
                <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-brand" /> Made for Nigeria, ready for beyond</span>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-stretch">
            <Reveal className="relative min-w-0">
              <div className="editorial-frame flex h-full overflow-hidden rounded-[24px] border border-line bg-paper shadow-elevated">
                <div className="relative min-h-[320px] w-full sm:min-h-[420px] lg:min-h-[680px]">
                  <img src="/images/hero-team.jpg" alt="Nigerian professionals collaborating around a laptop in a modern Lagos office" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14161a]/70 via-[#14161a]/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
                    <div>
                      <p className="eyebrow text-white/70">Community in action</p>
                      <p className="mt-2 max-w-md text-lg font-semibold leading-7 text-white sm:text-xl">A professional network built for real collaboration, not noise.</p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm backdrop-blur"><MapPin className="h-3.5 w-3.5 text-brand" /> Lagos, Nigeria</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 sm:items-stretch lg:grid-cols-1 lg:grid-rows-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <Reveal delay={80} className="h-full soft-panel editorial-frame flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow"><Sparkles className="h-3.5 w-3.5 text-signal" /> Sample idea preview</span>
                    <Badge tone="idea">Clean Energy</Badge>
                  </div>
                  <p className="mt-5 text-xl font-semibold leading-8 tracking-[-0.02em] text-ink">Pay-as-you-go solar kiosks for roadside businesses</p>
                  <p className="mt-3 text-sm leading-7 text-muted">A structured listing with the context collaborators need before the first conversation.</p>
                </div>
                <div className="mt-6 space-y-3 border-t border-dashed border-line-strong pt-4 text-sm">
                  <div className="flex items-center justify-between gap-3"><span className="text-muted">Location</span><span className="inline-flex items-center gap-1.5 font-medium text-ink"><MapPin className="h-3.5 w-3.5 text-brand" /> Lagos, Nigeria</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-muted">Stage</span><span className="font-medium text-ink">Prototype</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-muted">Seeking</span><span className="font-medium text-ink">Investor · Distribution</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-muted">Illustrative range</span><span className="font-semibold text-brand-ink">{formatNaira(5_000_000, true)} – {formatNaira(40_000_000, true)}</span></div>
                </div>
              </Reveal>

              <Reveal delay={140} className="h-full card editorial-frame overflow-hidden p-0">
                <div className="grid h-full min-h-[220px] grid-cols-2">
                  <div className="flex flex-col justify-between p-5">
                    <div>
                      <p className="eyebrow">Live context</p>
                      <p className="mt-3 text-sm font-semibold text-ink">Built for Nigerian cities and real working conditions.</p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {cities.slice(0, 4).map((city) => <span key={city} className="rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] font-medium text-muted">{city}</span>)}
                    </div>
                  </div>
                  <div className="relative min-h-[200px]">
                    <img src="/images/lagos-office.jpg" alt="Professionals working together in a Lagos office" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="border-t border-dashed border-line-strong">
          <div className="mx-auto grid max-w-shell grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {[
              { value: '₦0', label: 'Platform commission' },
              { value: '100%', label: 'Independent negotiations' },
              { value: 'Local', label: 'Nigeria-first discovery' },
              { value: 'Real', label: 'Structured opportunities' },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface px-4 py-5 sm:px-6">
                <p className="text-2xl font-bold tracking-[-0.04em] text-ink sm:text-3xl">{stat.value}</p>
                <p className="mt-1 font-mono text-2xs uppercase tracking-[0.12em] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="mx-auto max-w-shell px-4 py-16 sm:px-5 sm:py-20 lg:px-6 lg:py-24">
        <Reveal>
          <div className="grid gap-8 border-b border-dashed border-line-strong pb-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <span className="eyebrow">01 / Why Brainiac exists</span>
              <h2 className="section-heading mt-4 max-w-2xl text-balance">A professional network with a purpose-built ideas layer.</h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-muted">Social platforms are noisy. Generic forums hide serious opportunities. Brainiac gives Nigerian builders a focused place to share knowledge, publish ideas clearly, and make the right collaborations easier to find.</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="card editorial-frame overflow-hidden">
              <div className="grid h-full md:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="eyebrow">01</p>
                    <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-control bg-brand-soft text-brand"><Lightbulb className="h-5 w-5" /></div>
                    <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-ink">Publish real ideas</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">Give every opportunity enough structure for a serious person to evaluate it: problem, solution, stage, skills, location and funding need.</p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Problem', 'Solution', 'Stage', 'Skills', 'Funding'].map((item) => <span key={item} className="rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] font-medium text-muted">{item}</span>)}
                  </div>
                </div>
                <div className="relative min-h-[280px] border-t border-line md:border-l md:border-t-0">
                  <img src="/images/cafe-collab.jpg" alt="Nigerian colleagues collaborating over a laptop in a Lagos cafe" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="card editorial-frame flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="eyebrow">02</p>
                <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-control bg-brand-soft text-brand"><Users className="h-5 w-5" /></div>
                <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-ink">Find the right people</h3>
                <p className="mt-3 text-sm leading-7 text-muted">Discover founders, developers, designers, operators and investors across Nigerian cities — by skill, industry and collaboration intent.</p>
              </div>
              <div className="mt-8 space-y-3 border-t border-dashed border-line-strong pt-5">
                {[
                  { name: 'Adaeze', role: 'Product lead · Lagos', image: '/images/founders.jpg' },
                  { name: 'Tunde', role: 'Full-stack developer · Ibadan', image: '/images/office-discussion.jpg' },
                ].map((person) => (
                  <div key={person.name} className="flex items-center gap-3">
                    <img src={person.image} alt="" className="h-10 w-10 rounded-full object-cover ring-1 ring-line" loading="eager" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">{person.name}</p>
                      <p className="truncate text-xs text-muted">{person.role}</p>
                    </div>
                    <span className="text-[11px] font-medium text-brand-ink">Connect</span>
                  </div>
                ))}
                <p className="pt-1 text-[11px] text-muted">Illustrative profile previews — not real member claims.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-5">
            <div className="card editorial-frame flex h-full flex-col p-6 sm:p-8">
              <p className="eyebrow">03</p>
              <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-control bg-brand-soft text-brand"><MessageSquare className="h-5 w-5" /></div>
              <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-ink">Discuss independently</h3>
              <p className="mt-3 text-sm leading-7 text-muted">Brainiac helps people find each other. Conversations, negotiations and agreements stay directly between users.</p>
              <div className="mt-8 space-y-2.5">
                <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-line bg-elevated px-4 py-3 text-sm leading-6 text-ink">Hi — could your team use help with distribution in Kaduna?</div>
                <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-brand px-4 py-3 text-sm leading-6 text-white">Yes. Let’s compare notes on cold-chain partners this week.</div>
              </div>
              <p className="mt-3 text-[11px] text-muted">Illustrative conversation preview.</p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="card editorial-frame overflow-hidden">
              <div className="grid h-full md:grid-cols-[1.1fr_0.9fr]">
                <div className="relative min-h-[260px]">
                  <img src="/images/boardroom.jpg" alt="Diverse Nigerian business team discussing opportunities in a Lagos office" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14161a]/45 to-transparent md:bg-gradient-to-r" />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="eyebrow">04</p>
                    <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-control bg-brand-soft text-brand"><Compass className="h-5 w-5" /></div>
                    <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-ink">Discover opportunities</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">Browse by industry, stage, location and collaboration need. Find work worth your time, not endless content.</p>
                  </div>
                  <Link to="/signup" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline">Start exploring <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MARKETPLACE / FEATURE STORY */}
      <section className="border-y border-dashed border-line-strong bg-surface">
        <div className="mx-auto max-w-shell px-4 py-16 sm:px-5 sm:py-20 lg:px-6 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
            <Reveal>
              <span className="eyebrow">02 / The ideas marketplace</span>
              <h2 className="section-heading mt-4 text-balance">Turn a promising concept into something collaborators can act on.</h2>
              <p className="mt-5 text-base leading-8 text-muted">Every idea on Brainiac has room for the details that matter — so the right developer, operator, co-founder or investor can understand the opportunity before reaching out.</p>
              <div className="mt-8 space-y-4">
                {[
                  'Clear problem and proposed solution',
                  'Stage, industry and Nigerian location',
                  'Skills and collaboration roles you need',
                  'Naira funding needs shown transparently',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 border-b border-dashed border-line pb-4 last:border-0 last:pb-0">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span className="text-sm leading-7 text-ink">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/signup" className="mt-8 inline-flex"><Button size="lg">Publish an idea <ArrowRight className="h-4 w-4" /></Button></Link>
            </Reveal>

            <Reveal delay={100}>
              <div className="editorial-frame overflow-hidden rounded-[24px] border border-line bg-canvas shadow-elevated">
                <div className="border-b border-line bg-surface px-5 py-4 sm:px-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Badge tone="idea">Agritech</Badge>
                      <Badge>Prototype</Badge>
                    </div>
                    <span className="eyebrow">Sample structured listing</span>
                  </div>
                  <p className="mt-4 text-2xl font-bold leading-tight tracking-[-0.03em] text-ink sm:text-3xl">Shared solar cold-chain hubs for smallholder farmers</p>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">A modular cold-room network that lets farmers preserve produce, reduce post-harvest loss and sell at better market prices.</p>
                </div>
                <div className="grid gap-px bg-line sm:grid-cols-2">
                  <div className="bg-surface p-5 sm:p-6">
                    <p className="eyebrow">Problem</p>
                    <p className="mt-3 text-sm leading-7 text-muted">Perishable produce is lost daily because reliable cold storage is too expensive and too far away for smallholder farmers.</p>
                  </div>
                  <div className="bg-surface p-5 sm:p-6">
                    <p className="eyebrow">Proposed solution</p>
                    <p className="mt-3 text-sm leading-7 text-muted">Solar-powered cold rooms placed near farm clusters, booked by the crate with simple mobile payments and local operators.</p>
                  </div>
                </div>
                <div className="grid gap-px border-t border-line bg-line sm:grid-cols-3">
                  <div className="bg-paper px-5 py-4"><p className="eyebrow">Location</p><p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink"><MapPin className="h-3.5 w-3.5 text-brand" /> Zaria, Kaduna</p></div>
                  <div className="bg-paper px-5 py-4"><p className="eyebrow">Looking for</p><p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink"><Users className="h-3.5 w-3.5 text-brand" /> Investor · Developer</p></div>
                  <div className="bg-paper px-5 py-4"><p className="eyebrow">Funding need</p><p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink"><Banknote className="h-3.5 w-3.5" /> {formatNaira(18_000_000, true)}</p></div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DISCOVERY + TRUST */}
      <section className="mx-auto max-w-shell px-4 py-16 sm:px-5 sm:py-20 lg:px-6 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-10">
          <Reveal className="relative flex min-w-0 flex-col">
            <div className="editorial-frame relative h-full min-h-[340px] overflow-hidden rounded-[24px] border border-line shadow-elevated sm:min-h-[420px] lg:min-h-[560px]">
              <img src="/images/handshake.jpg" alt="Four Nigerian business professionals shaking hands after a meeting in Lagos" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14161a]/20 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-panel border border-line bg-surface/96 p-4 shadow-popover backdrop-blur sm:left-auto sm:right-5 sm:max-w-[320px]">
                <p className="eyebrow">Built for local discovery</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cities.map((city) => <span key={city} className="rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand-ink">{city}</span>)}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="flex h-full flex-col justify-center py-1 lg:py-4">
            <span className="eyebrow">03 / People and place</span>
            <h2 className="section-heading mt-4 max-w-xl text-balance">Meet collaborators who understand the context.</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted">Discover founders, developers, designers, operators and investors across Nigerian cities — with the skills, industries and collaboration goals that make a conversation worth having.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                { icon: Building2, title: 'Local discovery', text: 'Nigerian states, cities and industries.' },
                { icon: Banknote, title: 'Naira-first', text: 'Clear ₦ funding requirements.' },
                { icon: Smartphone, title: 'Mobile-ready', text: 'Built for low-data, on-the-go use.' },
              ].map((item) => (
                <div key={item.title} className="border-t border-dashed border-line-strong pt-4">
                  <item.icon className="h-5 w-5 text-brand" />
                  <p className="mt-3 text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-xs leading-6 text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXAMPLES */}
      <section className="border-y border-dashed border-line-strong bg-paper/60">
        <div className="mx-auto max-w-shell px-4 py-16 sm:px-5 sm:py-20 lg:px-6 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-dashed border-line-strong pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="eyebrow">04 / Opportunities in view</span>
                <h2 className="section-heading mt-4 text-balance">Browse ideas by what you can actually contribute.</h2>
                <p className="mt-4 text-base leading-7 text-muted">Filter by industry, stage, location and collaboration type. The listings below are sample previews showing how opportunities appear on Brainiac.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Agritech', 'Logistics', 'Clean Energy', 'Fintech'].map((tag) => <span key={tag} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted">{tag}</span>)}
              </div>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {sampleIdeas.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="card editorial-frame flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="idea">{item.category}</Badge>
                    <span className="eyebrow">Sample</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-7 tracking-[-0.02em] text-ink">{item.title}</h3>
                  <div className="mt-5 space-y-2.5 border-t border-dashed border-line-strong pt-4 text-sm">
                    <p className="inline-flex items-center gap-2 text-muted"><MapPin className="h-4 w-4 text-brand" /> {item.location}</p>
                    <div className="flex items-center justify-between gap-3"><span className="text-muted">Looking for</span><span className="font-medium text-ink">{item.need}</span></div>
                    <div className="flex items-center justify-between gap-3"><span className="text-muted">Illustrative funding</span><span className="font-semibold text-brand-ink">{formatNaira(item.amount, true)}</span></div>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold text-brand-ink">
                    <span>View listing structure</span><ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST / AUDIENCE */}
      <section className="mx-auto max-w-shell px-4 py-16 sm:px-5 sm:py-20 lg:px-6 lg:py-24">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">
          <Reveal className="h-full">
            <div className="card editorial-frame flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                <img src="/images/businesswomen.jpg" alt="Two Nigerian businesswomen collaborating with laptops in Lagos" className="absolute inset-0 h-full w-full object-cover object-[center_20%]" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14161a]/35 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="eyebrow">For professionals</p>
                <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-ink">Build credibility where it matters.</h3>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-muted">
                  {['Share credible insights and build your reputation.', 'Grow a network that reflects your skills and interests.', 'Find serious people, not just loud opinions.'].map((item) => (
                    <li key={item} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="h-full">
            <div className="card editorial-frame flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                <img src="/images/women-laptops.jpg" alt="Two professional women collaborating with laptops in Lagos" className="absolute inset-0 h-full w-full object-cover object-[center_25%]" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14161a]/35 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="eyebrow">For founders &amp; collaborators</p>
                <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-ink">Give your idea a real path forward.</h3>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-muted">
                  {['Publish ideas with problem, solution and needs.', 'Filter opportunities by stage, industry and location.', 'Start conversations and negotiate independently.'].map((item) => (
                    <li key={item} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-14 grid gap-8 border-t border-dashed border-line-strong pt-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="max-w-xl">
              <span className="eyebrow"><Globe2 className="h-3.5 w-3.5" /> 05 / A living community</span>
              <h2 className="section-heading mt-4 text-balance">People, ideas and conversations in one place.</h2>
              <p className="mt-4 text-base leading-7 text-muted">Photography from Lagos’ professional community illustrates the kind of collaboration Brainiac is built for. Interface listings shown on this page are sample previews.</p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-muted"><Search className="h-4 w-4 text-brand" /> Across Nigerian cities</div>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:items-start">
              {[
                { src: '/images/office-discussion.jpg', alt: 'Two colleagues discussing a project in a Lagos office', offset: '' },
                { src: '/images/women-laptops.jpg', alt: 'Two professional women working on laptops in Lagos', offset: 'md:translate-y-6' },
                { src: '/images/cafe-collab.jpg', alt: 'A team collaborating over a laptop in a Lagos cafe', offset: 'md:-translate-y-4' },
                { src: '/images/meeting-bright.jpg', alt: 'Business professionals in a bright Lagos office discussing a shared project', offset: '' },
              ].map((photo) => (
                <div key={photo.src} className={`overflow-hidden rounded-card border border-line shadow-card ${photo.offset}`}>
                  <img src={photo.src} alt={photo.alt} className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]" loading="eager" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-dashed border-line-strong bg-surface">
        <div className="mx-auto max-w-shell px-4 py-16 sm:px-5 sm:py-20 lg:px-6 lg:py-24">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <span className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> 06 / Join the network</span>
                <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-[1.02] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">Start building in public, with the right people.</h2>
              </div>
              <div className="lg:justify-self-end">
                <p className="max-w-md text-base leading-8 text-muted">Join Brainiac to share your perspective, discover opportunities and collaborate across Nigeria.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/signup"><Button size="lg">Join Brainiac <ArrowRight className="h-4 w-4" /></Button></Link>
                  <Link to="/about"><Button size="lg" variant="outline">Learn more</Button></Link>
                </div>
                <p className="mt-5 font-mono text-2xs uppercase tracking-[0.12em] text-muted">Free to use · No commissions · No transaction fees</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
