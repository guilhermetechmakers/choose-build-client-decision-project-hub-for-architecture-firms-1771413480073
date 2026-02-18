import { useParams, Link } from 'react-router-dom'
import { ChevronRight, Flag, ClipboardList } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const phases = [
  { id: 'kickoff', name: 'Kickoff', percent: 100 },
  { id: 'concept', name: 'Concept', percent: 100 },
  { id: 'schematic', name: 'Schematic Design', percent: 80 },
  { id: 'dd', name: 'Design Development', percent: 40 },
  { id: 'permitting', name: 'Permitting', percent: 0 },
  { id: 'ca', name: 'Construction Admin', percent: 0 },
  { id: 'handover', name: 'Handover', percent: 0 },
]

export function ProjectBoardPage() {
  useParams<{ projectId: string }>()
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/dashboard/projects" className="hover:text-foreground">Projects</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Riverside Residence</span>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-foreground">Project timeline</h1>
        <p className="text-muted-foreground">Phases and decision checkpoints</p>
      </div>

      {isLoading ? (
        <Skeleton className="h-32 w-full" />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Phases</CardTitle>
            <CardDescription>Horizontal phase timeline with percent-complete</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 md:flex-nowrap md:overflow-x-auto pb-2">
              {phases.map((phase) => (
                <div
                  key={phase.id}
                  className="min-w-[140px] rounded-lg border border-border bg-muted/30 p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-center gap-2">
                    <Flag className="h-4 w-4 text-primary" />
                    <span className="font-medium">{phase.name}</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{ width: `${phase.percent}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{phase.percent}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Decision checkpoints
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Decisions linked to this project appear in the Decision Log.</p>
          <Link to="/dashboard/decisions" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
            Open Decision Log →
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
