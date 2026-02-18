import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import type { Decision } from '@/types'

const mockDecisions: Decision[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Exterior cladding option',
    description: 'Choose between wood, metal, or composite.',
    status: 'pending_approval',
    options: [],
    costDelta: 12000,
    lastActivityAt: '2025-02-18T10:00:00Z',
    thumbnailUrl: undefined,
  },
  {
    id: '2',
    projectId: '1',
    title: 'Kitchen counter material',
    description: 'Quartz vs granite comparison.',
    status: 'approved',
    options: [],
    lastActivityAt: '2025-02-17T14:00:00Z',
    thumbnailUrl: undefined,
  },
]

const statusVariant: Record<Decision['status'], 'default' | 'secondary' | 'success' | 'warning'> = {
  draft: 'secondary',
  published: 'default',
  pending_approval: 'warning',
  approved: 'success',
  changes_requested: 'warning',
}

export function DecisionLogPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Decision Log</h1>
          <p className="text-muted-foreground">Structured decision cards and approval controls</p>
        </div>
        <Link to="/dashboard/decisions/new" className={cn(buttonVariants({ variant: 'primary' }), 'inline-flex items-center gap-2')}>
            <Plus className="h-4 w-4" />
            New decision
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Input placeholder="Search decisions..." className="max-w-xs" />
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">All</Button>
              <Button variant="tertiary" size="sm">Pending</Button>
              <Button variant="tertiary" size="sm">Approved</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {mockDecisions.map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/dashboard/decisions/${d.id}`}
                    className="flex items-center gap-4 py-4 transition-colors hover:bg-muted/50"
                  >
                    <div className="h-14 w-20 shrink-0 rounded-md bg-muted" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{d.title}</p>
                      <p className="truncate text-sm text-muted-foreground">{d.description}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{d.lastActivityAt}</p>
                    </div>
                    {d.costDelta != null && (
                      <span className="rounded-md border border-border px-2 py-1 text-xs">
                        ${d.costDelta.toLocaleString()}
                      </span>
                    )}
                    <Badge variant={statusVariant[d.status]}>{d.status.replace('_', ' ')}</Badge>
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
