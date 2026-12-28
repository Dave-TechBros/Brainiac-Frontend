import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-x-clip px-4 py-16 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_50%_30%,rgba(239,246,255,0.9),transparent_70%)]" />
      <div className="soft-panel editorial-frame relative animate-fade-up px-6 py-14 sm:px-12">
        <span className="eyebrow">Error 404 / Not found</span>
        <h1 className="display-heading mt-4 text-[2.25rem] sm:text-[2.75rem]">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">The page you’re looking for doesn’t exist or may have been moved.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/"><Button>Go home</Button></Link>
          <Link to="/explore"><Button variant="outline">Explore Brainiac</Button></Link>
        </div>
      </div>
    </div>
  )
}
