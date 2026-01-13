import { Task } from '../types'
import { format } from 'date-fns'

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const date = new Date(task.createdAt)
  const formattedDate = format(date, 'MMM dd, yyyy')

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-item-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        <div className="task-details">
          <h3 className="task-title">{task.title}</h3>
          <p className="task-description">{task.description}</p>
          <div className="task-meta">
            <span className="task-date">{formattedDate}</span>
            <span className={`task-priority priority-${task.priority}`}>
              {task.priority}
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="task-delete-btn"
        aria-label="Delete task"
      >
        ×
      </button>
    </div>
  )
}

export default TaskItem
