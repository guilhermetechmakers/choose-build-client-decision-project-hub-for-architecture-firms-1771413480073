import { useParams, Link } from 'react-router-dom'
import { ChevronRight, CheckCircle2, MessageSquare, History } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export function DecisionDetailPage() {
  const { decisionId } = useParams<{ decisionId: string }>()
  const isLoading = false
  const decision = {
    id: decisionId,
    title: 'Exterior cladding option',
    description: 'Choose between wood, metal, or composite with cost comparison.',
    status: 'pending_approval' as const,
    costDelta: 12000,
    options: [
      { id: '1', label: 'Wood', costDelta: 0, recommended: true },
      { id: '2', label: 'Metal', costDelta: 5000, recommended: false },
      { id: '3', label: 'Composite', costDelta: 12000, recommended: false },
    ],
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/dashboard/decisions" className="hover:text-foreground">Decision Log</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{decision?.title ?? decisionId}</span>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : decision ? (
        <>
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{decision.title}</CardTitle>
                  <p className="mt-1 text-muted-foreground">{decision.description}</p>
                </div>
                <Badge variant="warning">{decision.status.replace('_', ' ')}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Options</h3>
                <ul className="mt-2 grid gap-4 sm:grid-cols-3">
                  {decision.options.map((opt) => (
                    <li key={opt.id} className="rounded-lg border border-border p-4">
                      <p className="font-medium">{opt.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {opt.costDelta === 0 ? 'Base' : `+$${opt.costDelta.toLocaleString()}`}
                      </p>
                      {opt.recommended && (
                        <Badge variant="success" className="mt-2">Recommended</Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Approve
                </Button>
                <Button variant="secondary">Request change</Button>
                <Button variant="tertiary">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Comments
                </Button>
                <Button variant="tertiary">
                  <History className="mr-2 h-4 w-4" />
                  Version history
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Decision not found.</p>
            <Link to="/dashboard/decisions" className="mt-4 inline-block text-primary hover:underline">
              Back to Decision Log
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
