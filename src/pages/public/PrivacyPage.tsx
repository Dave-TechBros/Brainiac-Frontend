import { PageHeader } from '@/components/ui/page'

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-5">
      <PageHeader eyebrow="Legal / 01" title="Privacy Policy" description="Last updated: May 2026" />
      <div className="mt-8 divide-y divide-dashed divide-line-strong text-sm leading-7 text-muted">
        <section className="py-6 first:pt-0">
          <h2 className="eyebrow text-ink">1. Information we collect</h2>
          <p className="mt-3">When you use Brainiac, we may collect account details (name, email, location, professional headline), content you publish (posts, ideas, comments, messages), and usage information needed to operate and improve the service.</p>
        </section>
        <section className="py-6">
          <h2 className="eyebrow text-ink">2. How we use information</h2>
          <p className="mt-3">We use your information to provide the platform, personalize discovery, enable connections and messaging, maintain safety, and communicate important service updates. We do not sell personal data.</p>
        </section>
        <section className="py-6">
          <h2 className="eyebrow text-ink">3. Your choices</h2>
          <p className="mt-3">You can update your profile, control visibility settings, manage notifications and report content. You may request account deletion through support channels when the live service launches.</p>
        </section>
        <section className="py-6">
          <h2 className="eyebrow text-ink">4. Safety and moderation</h2>
          <p className="mt-3">We may review reports and take action against content or accounts that violate our terms, including spam, abuse, impersonation or harmful content.</p>
        </section>
        <section className="py-6">
          <h2 className="eyebrow text-ink">5. Data protection</h2>
          <p className="mt-3">We apply reasonable technical and organizational measures to protect your information. No system is perfectly secure, so please use strong passwords and report suspicious activity.</p>
        </section>
      </div>
      <p className="soft-panel mt-4 p-4 text-xs leading-6 text-muted">This page is a product placeholder for the frontend MVP and should be reviewed by qualified counsel before public launch.</p>
    </div>
  )
}
