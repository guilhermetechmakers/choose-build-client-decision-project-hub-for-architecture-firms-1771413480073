import { Link } from 'react-router-dom'
import { ChevronRight, UserPlus } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function AdminUsersPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/dashboard/admin" className="hover:text-foreground">Admin</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">User management</span>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-foreground">User Management</h1>
        <Button variant="primary">
          <UserPlus className="mr-2 h-4 w-4" />
          Invite user
        </Button>
      </div>

      <Card>
        <CardHeader>
          <Input placeholder="Search users..." className="max-w-xs" />
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">User table with role definitions and bulk actions. Invite form for new users.</p>
        </CardContent>
      </Card>
    </div>
  )
}
