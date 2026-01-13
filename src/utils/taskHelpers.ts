import { Task } from '../types'

// Helper to check if task is overdue (if we had due dates)
export function isTaskOverdue(task: Task): boolean {
  // This is a placeholder - we don't have due dates yet
  return false
}

// Helper to sort tasks
export function sortTasksByPriority(tasks: Task[]): Task[] {
  const priorityOrder = { high: 3, medium: 2, low: 1 }
  return [...tasks].sort((a, b) => {
    return priorityOrder[b.priority] - priorityOrder[a.priority]
  })
}

// Helper to get task count by status
export function getTaskCounts(tasks: Task[]): { total: number; active: number; completed: number } {
  return {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  }
}
