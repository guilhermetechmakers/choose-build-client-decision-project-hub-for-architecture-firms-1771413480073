export interface User {
  id: string
  email: string
  name: string
  avatarUrl?: string
  role: string
  emailVerified?: boolean
}

export interface Project {
  id: string
  name: string
  status: 'active' | 'completed' | 'on_hold'
  phase: string
  progressPercent: number
  pendingApprovalsCount?: number
  updatedAt: string
}

export type DecisionStatus = 'draft' | 'published' | 'pending_approval' | 'approved' | 'changes_requested'

export interface DecisionOption {
  id: string
  label: string
  imageUrl?: string
  costDelta?: number
  recommended?: boolean
}

export interface Decision {
  id: string
  projectId: string
  title: string
  description?: string
  status: DecisionStatus
  options: DecisionOption[]
  costDelta?: number
  recommendedOptionId?: string
  publishedAt?: string
  approvedAt?: string
  lastActivityAt: string
  thumbnailUrl?: string
}

export interface AuditLogEntry {
  id: string
  action: string
  userId: string
  userName: string
  timestamp: string
  metadata?: Record<string, unknown>
}
