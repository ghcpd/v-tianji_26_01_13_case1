import { useState, useEffect } from 'react'
import { Task } from '../types'
import { loadTasks, saveTasks } from '../utils/storage'

// Custom hook for task management
// Note: This duplicates some logic from App.tsx - we should consolidate
export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const loaded = loadTasks()
    setTasks(loaded)
  }, [])

  useEffect(() => {
    if (tasks.length > 0) {
      saveTasks(tasks)
    }
  }, [tasks])

  const addTask = (title: string, desc: string) => {
    const task: Task = {
      id: `${Date.now()}-${Math.random()}`,
      title,
      description: desc,
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium'
    }
    setTasks(prev => [...prev, task])
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))
  }

  const removeTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return { tasks, addTask, updateTask, removeTask }
}
