import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderKanban,
  ClipboardList,
  MessageSquare,
  FileText,
  Calendar,
  LayoutTemplate,
  BarChart3,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Shield,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button, buttonVariants } from '@/components/ui/button'

const SIDEBAR_STORAGE_KEY = 'choose-build-sidebar-collapsed'

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
  { to: '/dashboard/decisions', label: 'Decision Log', icon: ClipboardList },
  { to: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
  { to: '/dashboard/files', label: 'Files & Drawings', icon: FileText },
  { to: '/dashboard/meetings', label: 'Meetings', icon: Calendar },
  { to: '/dashboard/templates', label: 'Templates', icon: LayoutTemplate },
  { to: '/dashboard/reports', label: 'Reports', icon: BarChart3 },
  { to: '/dashboard/billing', label: 'Billing', icon: CreditCard },
]

const bottomItems = [
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
  { to: '/dashboard/admin', label: 'Admin', icon: Shield },
]

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })
  const location = useLocation()

  const toggle = () => {
    const next = !collapsed
    setCollapsed(next)
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next))
    } catch {
      /* ignore */
    }
  }

  return (
    <aside
      className={cn(
        'flex flex-col border-r border-border bg-card transition-[width] duration-300 ease-in-out',
        collapsed ? 'w-[72px]' : 'w-64'
      )}
      aria-label="Dashboard navigation"
    >
      <div className="flex h-14 items-center justify-between border-b border-border px-3">
        {!collapsed && (
          <NavLink to="/dashboard" className="font-semibold text-primary">
            Choose & Build
          </NavLink>
        )}
        <Button
          variant="tertiary"
          size="icon"
          onClick={toggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="shrink-0"
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </Button>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2" role="navigation">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to || (to !== '/dashboard' && location.pathname.startsWith(to))
          return (
            <NavLink
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-200',
                'hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          )
        })}
      </nav>
      <div className="border-t border-border space-y-0.5 p-2">
        {bottomItems.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to || (to === '/dashboard/admin' && location.pathname.startsWith('/dashboard/admin'))
          return (
            <NavLink
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                'hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          )
        })}
      </div>
    </aside>
  )
}

export function QuickCreateButton() {
  return (
    <NavLink to="/dashboard/decisions/new" className={cn(buttonVariants({ variant: 'primary', size: 'sm' }), 'gap-2')}>
      <PlusCircle className="h-4 w-4" />
      New decision
    </NavLink>
  )
}
