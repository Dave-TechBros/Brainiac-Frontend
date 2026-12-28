import { PageHeader } from '@/components/ui/page'

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-5">
      <PageHeader eyebrow="Legal / 02" title="Terms of Service" description="Last updated: May 2026" />
      <div className="mt-8 divide-y divide-dashed divide-line-strong text-sm leading-7 text-muted">
        <section className="py-6 first:pt-0">
          <h2 className="eyebrow text-ink">1. Using Brainiac</h2>
          <p className="mt-3">Brainiac provides a platform for professional networking, content sharing and idea discovery. You are responsible for the information you share and for complying with applicable laws.</p>
        </section>
        <section className="py-6">
          <h2 className="eyebrow text-ink">2. User content and responsibility</h2>
          <p className="mt-3">You retain ownership of content you create. By posting, you grant Brainiac a limited license to display and distribute that content on the platform. You are responsible for ensuring you have the right to share what you publish.</p>
        </section>
        <section className="py-6">
          <h2 className="eyebrow text-ink">3. No guarantees or intermediary role</h2>
          <p className="mt-3">Brainiac does not guarantee funding, partnerships, employment, investment outcomes, or the accuracy of user-submitted content. Brainiac does not act as an agent, broker or escrow provider and is not a party to agreements between users.</p>
        </section>
        <section className="py-6">
          <h2 className="eyebrow text-ink">4. Free access and sponsored content</h2>
          <p className="mt-3">Brainiac is free to use. There are no subscriptions, commissions or transaction fees. Optional sponsored content may appear and will be clearly labeled.</p>
        </section>
        <section className="py-6">
          <h2 className="eyebrow text-ink">5. Acceptable use</h2>
          <p className="mt-3">Do not post spam, misleading claims, abusive content, infringing material, or content that violates the rights of others. We may remove content or restrict accounts that harm the community.</p>
        </section>
      </div>
      <p className="soft-panel mt-4 p-4 text-xs leading-6 text-muted">This page is a product placeholder for the frontend MVP and should be reviewed by qualified counsel before public launch.</p>
    </div>
  )
}
