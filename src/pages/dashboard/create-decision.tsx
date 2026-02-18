import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ChevronRight, Upload } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export function CreateDecisionPage() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 500))
    navigate('/dashboard/decisions')
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/dashboard/decisions" className="hover:text-foreground">Decision Log</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">New decision</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Decision details</CardTitle>
            <CardDescription>Multi-step publisher: info, options, cost, recommendation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="e.g. Exterior cladding option" error={errors.title?.message} {...register('title')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Brief context for the client"
                {...register('description')}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Options & media</CardTitle>
            <CardDescription>Upload images or PDFs for each option</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-12">
              <Upload className="h-10 w-10 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">Drag and drop or click to upload</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Audience & permissions</CardTitle>
            <CardDescription>Who can approve and when to publish</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Required approvers and schedule can be configured here.</p>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button type="submit" isLoading={isSubmitting}>
            Save draft
          </Button>
          <Button type="button" variant="secondary">
            Preview
          </Button>
          <Link to="/dashboard/decisions" className={buttonVariants({ variant: 'tertiary' })}>Cancel</Link>
        </div>
      </form>
    </div>
  )
}
