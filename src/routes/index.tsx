import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/auth/login'
import { SignupPage } from '@/pages/auth/signup'
import { PasswordResetPage } from '@/pages/auth/password-reset'
import { EmailVerificationPage } from '@/pages/auth/email-verification'
import { DashboardOverviewPage } from '@/pages/dashboard/overview'
import { ProjectsPage } from '@/pages/dashboard/projects'
import { ProjectBoardPage } from '@/pages/dashboard/project-board'
import { DecisionLogPage } from '@/pages/dashboard/decisions'
import { DecisionDetailPage } from '@/pages/dashboard/decision-detail'
import { CreateDecisionPage } from '@/pages/dashboard/create-decision'
import { MessagesPage } from '@/pages/dashboard/messages'
import { FilesPage } from '@/pages/dashboard/files'
import { MeetingsPage } from '@/pages/dashboard/meetings'
import { TemplatesPage } from '@/pages/dashboard/templates'
import { ReportsPage } from '@/pages/dashboard/reports'
import { BillingPage } from '@/pages/dashboard/billing'
import { OrdersPage } from '@/pages/dashboard/orders'
import { ProfilePage } from '@/pages/dashboard/profile'
import { SettingsPage } from '@/pages/dashboard/settings'
import { AdminDashboardPage } from '@/pages/dashboard/admin'
import { AdminUsersPage } from '@/pages/dashboard/admin-users'
import { AdminAuditPage } from '@/pages/dashboard/admin-audit'
import { PrivacyPage, TermsPage, CookiePolicyPage } from '@/pages/legal'
import { NotFoundPage } from '@/pages/not-found'
import { ServerErrorPage } from '@/pages/server-error'
import { HelpPage } from '@/pages/help'

const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/password-reset', element: <PasswordResetPage /> },
  { path: '/email-verification', element: <EmailVerificationPage /> },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/terms', element: <TermsPage /> },
  { path: '/cookies', element: <CookiePolicyPage /> },
  { path: '/help', element: <HelpPage /> },
  { path: '/500', element: <ServerErrorPage /> },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardOverviewPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:projectId', element: <ProjectBoardPage /> },
      { path: 'decisions', element: <DecisionLogPage /> },
      { path: 'decisions/new', element: <CreateDecisionPage /> },
      { path: 'decisions/:decisionId', element: <DecisionDetailPage /> },
      { path: 'messages', element: <MessagesPage /> },
      { path: 'files', element: <FilesPage /> },
      { path: 'meetings', element: <MeetingsPage /> },
      { path: 'templates', element: <TemplatesPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'billing', element: <BillingPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'admin', element: <AdminDashboardPage /> },
      { path: 'admin/users', element: <AdminUsersPage /> },
      { path: 'admin/audit', element: <AdminAuditPage /> },
    ],
  },
  { path: '/404', element: <NotFoundPage /> },
  { path: '*', element: <Navigate to="/404" replace /> },
])

export function Routes() {
  return <RouterProvider router={router} />
}
