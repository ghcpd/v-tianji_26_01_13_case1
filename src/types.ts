export interface Task {
  id: string
  title: string
  description: string
  completed: boolean
  createdAt: string
  priority: 'low' | 'medium' | 'high'
}

export type FilterType = 'all' | 'active' | 'completed'
