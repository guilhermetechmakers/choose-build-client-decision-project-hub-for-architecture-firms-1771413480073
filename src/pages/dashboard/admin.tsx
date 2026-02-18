import { Users, LayoutTemplate, CreditCard, BarChart3 } from 'lucide-react'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Link } from 'react-router-dom'

export function AdminDashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Firm-level admin: users, templates, billing, audit logs</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'User management', icon: Users, href: '/dashboard/admin/users', desc: 'Invite, roles, bulk actions' },
          { title: 'Templates', icon: LayoutTemplate, href: '/dashboard/admin/templates', desc: 'Firm templates' },
          { title: 'Billing', icon: CreditCard, href: '/dashboard/billing', desc: 'Plan and invoices' },
          { title: 'Usage & audit', icon: BarChart3, href: '/dashboard/admin/audit', desc: 'Metrics and logs' },
        ].map(({ title, icon: Icon, href, desc }) => (
          <Link key={title} to={href}>
            <Card className="transition-all duration-200 hover:scale-[1.02] hover:shadow-card-hover">
              <CardHeader>
                <Icon className="h-8 w-8 text-primary" />
                <CardTitle className="text-base">{title}</CardTitle>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
