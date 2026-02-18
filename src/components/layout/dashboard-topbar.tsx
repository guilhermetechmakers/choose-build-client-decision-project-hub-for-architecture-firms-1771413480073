import { Link } from 'react-router-dom'
import { Bell, User, LogOut, Menu } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { QuickCreateButton } from './dashboard-sidebar'

interface DashboardTopbarProps {
  onMenuClick?: () => void
}

export function DashboardTopbar({ onMenuClick }: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-card px-4">
      <div className="flex items-center gap-4">
        {onMenuClick && (
          <Button variant="tertiary" size="icon" onClick={onMenuClick} aria-label="Open menu" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        )}
        <QuickCreateButton />
      </div>
      <div className="flex items-center gap-2">
        <Button variant="tertiary" size="icon" aria-label="Notifications">
          <Bell className="h-5 w-5" />
        </Button>
        <Link to="/dashboard/profile" className={cn(buttonVariants({ variant: 'tertiary', size: 'icon' }))} aria-label="Profile">
          <User className="h-5 w-5" />
        </Link>
        <Link to="/login" className={cn(buttonVariants({ variant: 'tertiary', size: 'icon' }))} aria-label="Sign out">
          <LogOut className="h-5 w-5" />
        </Link>
      </div>
    </header>
  )
}
