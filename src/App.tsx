import { useState, useEffect } from 'react'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import FilterBar from './components/FilterBar'
import { Task, FilterType } from './types'
import { loadTasks, saveTasks } from './utils/storage'
import './App.css'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<FilterType>('all')

  useEffect(() => {
    const loadedTasks = loadTasks()
    setTasks(loadedTasks)
  }, [])

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (title: string, description: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium'
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className="app">
      <header className="app-header">
        <h1>TaskFlow</h1>
        <p>Collaborative Task Management</p>
      </header>
      <main className="app-main">
        <TaskForm onAdd={addTask} />
        <FilterBar currentFilter={filter} onFilterChange={setFilter} />
        <TaskList 
          tasks={filteredTasks} 
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      </main>
    </div>
  )
}

export default App
