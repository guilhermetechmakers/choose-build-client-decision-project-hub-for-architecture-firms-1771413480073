import { Link } from 'react-router-dom'
import { CreditCard, FileText } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function BillingPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Billing</h1>
        <p className="text-muted-foreground">Plan, payment, and invoice history</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Current plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">Professional</p>
            <p className="text-sm text-muted-foreground">Per-seat billing. Update payment method or change plan in checkout.</p>
            <Button variant="secondary" className="mt-4">
              Manage subscription
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Invoice history
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Download past invoices. View order/transaction history for full audit.</p>
            <Link to="/dashboard/orders" className={cn(buttonVariants({ variant: 'tertiary' }), 'mt-4 inline-flex')}>
              View transactions
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
