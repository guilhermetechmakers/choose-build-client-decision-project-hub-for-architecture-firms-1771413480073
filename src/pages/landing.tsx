import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, FileCheck, MessageSquare, BarChart3 } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-border bg-gradient-to-b from-card to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgb(var(--primary)/0.15),transparent)]" />
        <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-xl font-semibold text-primary">
            Choose & Build
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Log in
            </Link>
            <Link to="/signup" className={buttonVariants({ variant: 'primary' })}>Get started</Link>
          </div>
        </nav>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-hero font-bold tracking-tight text-foreground">
              Client decisions, one source of truth
            </h1>
            <p className="mt-6 text-lg leading-7 text-muted-foreground">
              Centralize project management and client approvals from kickoff to handover. Reduce scope creep and approval latency with audit-ready decision logs.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link to="/signup" className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'gap-2 inline-flex')}>
                Start free trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>Sign in</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Features bento */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-semibold text-foreground sm:text-3xl">
          Built for architecture firms
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Decision Log, contextual messaging, timeline checkpoints, and exportable handover packages.
        </p>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FileCheck, title: 'Decision Log', desc: 'Structured cards with options, cost deltas, and approval controls.' },
            { icon: MessageSquare, title: 'Contextual threads', desc: 'Conversations tied to decisions and drawings.' },
            { icon: BarChart3, title: 'Reports & KPIs', desc: 'Pending approvals, turnaround, and project health.' },
            { icon: CheckCircle2, title: 'Audit-ready', desc: 'Immutable versions and timestamped approvals.' },
          ].map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className={cn(
                'rounded-lg border border-border bg-card p-6 shadow-card transition-all duration-200 hover:scale-[1.02] hover:shadow-card-hover',
                i === 0 && 'sm:col-span-2 lg:col-span-1'
              )}
            >
              <Icon className="h-10 w-10 text-primary" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-semibold text-foreground">Ready to streamline approvals?</h2>
          <p className="mt-2 text-muted-foreground">Start your free trial. No credit card required.</p>
          <Link to="/signup" className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'mt-6 inline-flex')}>
            Get started
          </Link>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4">
          <span className="text-sm text-muted-foreground">© Choose & Build</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
            <Link to="/help" className="text-sm text-muted-foreground hover:text-foreground">Help</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
