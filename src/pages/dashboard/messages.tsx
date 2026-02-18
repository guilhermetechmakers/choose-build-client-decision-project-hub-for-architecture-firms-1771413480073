import { MessageSquare, Send } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'

export function MessagesPage() {
  const isLoading = false

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-4 animate-fade-in md:flex-row">
      <Card className="flex w-full flex-col md:w-80 md:shrink-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Threads
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Contextual threads tied to decisions, files, and tasks. Select a thread or start a new conversation.</p>
          )}
        </CardContent>
      </Card>
      <Card className="flex flex-1 flex-col">
        <CardContent className="flex flex-1 flex-col justify-between p-4">
          <div className="flex-1 overflow-y-auto">
            <p className="text-muted-foreground">Select a thread or create a new message linked to a decision or file.</p>
          </div>
          <div className="mt-4 flex gap-2">
            <Input placeholder="Type a message..." className="flex-1" />
            <Button variant="primary" size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
