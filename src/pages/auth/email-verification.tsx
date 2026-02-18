import { Link } from 'react-router-dom'
import { Mail, CheckCircle2 } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function EmailVerificationPage() {
  const verified = false // would come from route state or query

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="text-xl font-semibold text-primary">Choose & Build</Link>
        </div>
        <Card className="animate-fade-in-up">
          <CardHeader>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              {verified ? <CheckCircle2 className="h-6 w-6 text-primary" /> : <Mail className="h-6 w-6 text-primary" />}
            </div>
            <CardTitle className="text-center">
              {verified ? 'Email verified' : 'Verify your email'}
            </CardTitle>
            <CardDescription className="text-center">
              {verified
                ? 'Your email is verified. You can continue to the dashboard.'
                : 'We sent a verification link to your email. Click the link to verify.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!verified && (
              <Button variant="secondary" className="w-full">
                Resend verification email
              </Button>
            )}
            <Link to={verified ? '/dashboard' : '/login'} className={cn(buttonVariants(), 'w-full inline-flex justify-center')}>
              {verified ? 'Go to dashboard' : 'Back to log in'}
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
