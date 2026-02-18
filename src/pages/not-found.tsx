import { Link } from 'react-router-dom'
import { FileQuestion } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <FileQuestion className="h-16 w-16 text-muted-foreground" />
      <h1 className="mt-6 text-2xl font-bold text-foreground">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you're looking for doesn't exist or was moved.</p>
      <Link to="/" className={cn(buttonVariants({ variant: 'primary' }), 'mt-8')}>
        Go home
      </Link>
    </div>
  )
}
