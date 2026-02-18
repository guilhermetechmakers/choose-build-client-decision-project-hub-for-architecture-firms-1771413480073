import { Link } from 'react-router-dom'
import { ClipboardList, FolderKanban, Calendar, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { Project } from '@/types'

const mockProjects: Project[] = [
  { id: '1', name: 'Riverside Residence', status: 'active', phase: 'Schematic Design', progressPercent: 45, pendingApprovalsCount: 3, updatedAt: '2025-02-18T10:00:00Z' },
  { id: '2', name: 'Downtown Office', status: 'active', phase: 'Design Development', progressPercent: 70, pendingApprovalsCount: 1, updatedAt: '2025-02-17T14:00:00Z' },
]

export function DashboardOverviewPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Overview</h1>
        <p className="text-muted-foreground">Your projects and pending approvals</p>
      </div>

      {/* KPI tiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Pending approvals', value: '4', icon: ClipboardList, trend: '+2', href: '/dashboard/decisions' },
          { label: 'Active projects', value: '2', icon: FolderKanban, trend: null, href: '/dashboard/projects' },
          { label: 'Meetings this week', value: '3', icon: Calendar, trend: null, href: '/dashboard/meetings' },
          { label: 'On track', value: '2/2', icon: TrendingUp, trend: null, href: '/dashboard/reports' },
        ].map(({ label, value, icon: Icon, href }) => (
          <Link key={label} to={href}>
            <Card className="transition-all duration-200 hover:scale-[1.02] hover:shadow-card-hover">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
                <Icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? <Skeleton className="h-8 w-16" /> : <span className="text-2xl font-bold">{value}</span>}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Projects list */}
      <Card>
        <CardHeader>
          <CardTitle>Recent projects</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {mockProjects.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/dashboard/projects/${p.id}`}
                    className="flex items-center justify-between py-4 transition-colors hover:bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{p.phase} · {p.progressPercent}%</p>
                    </div>
                    {p.pendingApprovalsCount ? (
                      <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-xs font-medium text-warning">
                        {p.pendingApprovalsCount} pending
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
