import { Link } from 'react-router-dom'
import { BookOpen, Mail } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export function HelpPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4">
          <Link to="/" className="text-primary font-medium hover:underline">
            Choose & Build
          </Link>
          <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">Log in</Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">Help & Support</h1>
        <p className="mt-2 text-muted-foreground">FAQs, guides, and contact</p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Guides
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Onboarding guides and release notes. Search FAQs below.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Contact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="help-email">Email</Label>
                  <Input id="help-email" type="email" placeholder="you@firm.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="help-message">Message</Label>
                  <textarea
                    id="help-message"
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="Describe your issue..."
                  />
                </div>
                <Button type="submit">Send</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
