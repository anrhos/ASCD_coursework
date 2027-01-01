
type TaskCardProps = {
  title: string
  description: string
  priority: 'High' | 'Medium' | 'Low'
  completed: boolean
  onToggle: () => void
  onEdit: () => void
}

function TaskCard({
  title,
  description,
  priority,
  completed,
  onToggle,
  onEdit,
}: TaskCardProps) {
  return (
    <article className="task-card">
      <button
        type="button"
        className={`task-check ${completed ? 'completed' : ''}`}
        onClick={onToggle}
        aria-label={
          completed ? 'Mark task as pending' : 'Mark task as completed'
        }
        aria-pressed={completed}
      />

      <div className="task-details">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <span className={`priority ${priority.toLowerCase()}`}>
        {priority}
      </span>

      <button type="button" onClick={onEdit}>
        Edit
      </button>
    </article>
  )
}

export default TaskCard
