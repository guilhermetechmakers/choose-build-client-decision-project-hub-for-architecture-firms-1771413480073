import { Link } from 'react-router-dom'

interface LegalPageProps {
  title: string
  content: string
}

export function LegalPage({ title, content }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card py-4">
        <div className="mx-auto max-w-3xl px-4">
          <Link to="/" className="text-primary font-medium hover:underline">
            Choose & Build
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <div className="prose prose-neutral mt-6 dark:prose-invert" dangerouslySetInnerHTML={{ __html: content }} />
        <p className="mt-8 text-sm text-muted-foreground">
          <Link to="/" className="text-primary hover:underline">Back to home</Link>
        </p>
      </main>
    </div>
  )
}

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      content="<p>We collect and use your data in accordance with applicable laws. Contact us for data export or deletion requests (GDPR).</p>"
    />
  )
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      content="<p>By using Choose & Build you agree to these terms. Audit logs and decision records are retained as specified.</p>"
    />
  )
}

export function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      content="<p>We use essential and analytics cookies. Consent controls are available in settings.</p>"
    />
  )
}
