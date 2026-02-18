import { Settings as SettingsIcon } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function SettingsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Notifications, connected accounts, billing contact (admins)</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SettingsIcon className="h-5 w-5" />
            Account
          </CardTitle>
          <CardDescription>Security and notification preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="secondary">Update preferences</Button>
        </CardContent>
      </Card>
    </div>
  )
}
