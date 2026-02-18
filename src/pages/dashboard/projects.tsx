import { Link } from 'react-router-dom'
import { FolderKanban } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import type { Project } from '@/types'

const mockProjects: Project[] = [
  { id: '1', name: 'Riverside Residence', status: 'active', phase: 'Schematic Design', progressPercent: 45, pendingApprovalsCount: 3, updatedAt: '2025-02-18T10:00:00Z' },
  { id: '2', name: 'Downtown Office', status: 'active', phase: 'Design Development', progressPercent: 70, pendingApprovalsCount: 1, updatedAt: '2025-02-17T14:00:00Z' },
]

export function ProjectsPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground">Timeline and phase management</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockProjects.map((project) => (
            <Link key={project.id} to={`/dashboard/projects/${project.id}`}>
              <Card className="h-full transition-all duration-200 hover:scale-[1.02] hover:shadow-card-hover">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <FolderKanban className="h-10 w-10 text-primary" />
                    <Badge variant={project.status === 'active' ? 'success' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{project.phase}</p>
                </CardHeader>
                <CardContent>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary transition-all"
                      style={{ width: `${project.progressPercent}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{project.progressPercent}% complete</p>
                  {project.pendingApprovalsCount ? (
                    <p className="mt-1 text-xs text-warning">{project.pendingApprovalsCount} pending approval(s)</p>
                  ) : null}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
