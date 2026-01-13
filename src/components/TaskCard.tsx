import { Task } from '../types'

// Alternative task display component
// This is similar to TaskItem but uses different styling approach
// Both components exist in the codebase - we should standardize
interface TaskCardProps {
  task: Task
  onComplete: (id: string) => void
  onRemove: (id: string) => void
}

export default function TaskCard({ task, onComplete, onRemove }: TaskCardProps) {
  return (
    <div className="card" style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0' }}>
      <h4>{task.title}</h4>
      <p>{task.description}</p>
      <button onClick={() => onComplete(task.id)}>Toggle</button>
      <button onClick={() => onRemove(task.id)}>Delete</button>
    </div>
  )
}
