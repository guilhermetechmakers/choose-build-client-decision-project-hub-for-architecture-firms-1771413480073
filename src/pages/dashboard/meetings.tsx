import { Calendar, Plus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export function MeetingsPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Meetings & Agendas</h1>
          <p className="text-muted-foreground">Agenda builder, notes template, export minutes</p>
        </div>
        <Button variant="primary">
          <Plus className="mr-2 h-4 w-4" />
          New meeting
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Upcoming
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No upcoming meetings. Create one to link agendas to decisions and tasks.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
