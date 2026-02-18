import { FolderOpen, Upload } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'

export function FilesPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Files & Drawings</h1>
          <p className="text-muted-foreground">Project assets with versions and link-to-decision</p>
        </div>
        <Button variant="primary">
          <Upload className="mr-2 h-4 w-4" />
          Upload
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Input placeholder="Search files..." className="max-w-xs" />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16">
              <FolderOpen className="h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-sm text-muted-foreground">No files yet. Upload drawings or documents.</p>
              <Button variant="secondary" className="mt-4">
                <Upload className="mr-2 h-4 w-4" />
                Upload file
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
