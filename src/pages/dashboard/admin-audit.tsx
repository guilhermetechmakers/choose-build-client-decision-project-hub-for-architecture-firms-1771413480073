import { Link } from 'react-router-dom'
import { ChevronRight, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function AdminAuditPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/dashboard/admin" className="hover:text-foreground">Admin</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Usage & audit</span>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-foreground">Usage & Audit Logs</h1>
        <p className="text-muted-foreground">Metrics and audit logs for governance</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Audit log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Append-only audit events for publishes, approvals, and billing changes.</p>
        </CardContent>
      </Card>
    </div>
  )
}
