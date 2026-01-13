import { Task } from '../types'

// Component to display task statistics
// This component exists but is not used anywhere in the app
interface TaskStatsProps {
  tasks: Task[]
}

export default function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const active = total - completed

  return (
    <div style={{ padding: '10px', background: '#f0f0f0', borderRadius: '4px', marginBottom: '20px' }}>
      <div>Total: {total}</div>
      <div>Active: {active}</div>
      <div>Completed: {completed}</div>
    </div>
  )
}
