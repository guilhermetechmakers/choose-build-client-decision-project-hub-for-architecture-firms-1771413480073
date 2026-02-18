import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ServerErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <AlertCircle className="h-16 w-16 text-destructive" />
      <h1 className="mt-6 text-2xl font-bold text-foreground">Something went wrong</h1>
      <p className="mt-2 text-muted-foreground">We've been notified. Please try again.</p>
      <Link to="/" className={cn(buttonVariants({ variant: 'primary' }), 'mt-8')}>
        Go home
      </Link>
    </div>
  )
}
