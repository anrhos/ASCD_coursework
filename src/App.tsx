
import { useState } from 'react'
import './App.css'

import Sidebar from './components/sidebar'
import StatCard from './components/StatCard'
import TaskCard from './components/TaskCard'

type Task = {
  id: number
  title: string
  description: string
  priority: 'High' | 'Medium' | 'Low'
  completed: boolean
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: 'Complete coursework research',
      description: 'Review requirements and prepare notes.',
      priority: 'High',
      completed: true,
    },
    {
      id: 2,
      title: 'Study React components',
      description: 'Practise JSX and reusable components.',
      priority: 'Medium',
      completed: true,
    },
    {
      id: 3,
      title: 'Set up GitHub repository',
      description: 'Initialise the coursework project.',
      priority: 'Low',
      completed: true,
    },
  ])

  // Form state
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Task['priority']>('Medium')
  const [error, setError] = useState('')

  // Toggle task completion
  const handleToggleTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  // Add a new task
  const handleAddTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!title.trim()) {
      setError('Please enter a task title.')
      return
    }

    if (!description.trim()) {
      setError('Please enter a task description.')
      return
    }

    if (title.trim().length < 3) {
      setError('Task title must contain at least 3 characters.')
      return
    }

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      priority,
      completed: false,
    }

    setTasks((currentTasks) => [...currentTasks, newTask])

    // Reset the form
    setTitle('')
    setDescription('')
    setPriority('Medium')
    setError('')
    setShowForm(false)
  }

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length

  const pendingTasks = tasks.length - completedTasks

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <p>Personal Workspace</p>
          <div className="profile">R</div>
        </header>

        <div className="dashboard">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">YOUR PERSONAL SPACE</p>
              <h1>Good morning!</h1>
              <p>Let's make today productive.</p>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={() => {
                setShowForm(!showForm)
                setError('')
              }}
            >
              {showForm ? 'Cancel' : '+ Add New Task'}
            </button>
          </section>

          {showForm && (
            <section className="add-task-form">
              <h2>Create a new task</h2>

              <form onSubmit={handleAddTask}>
                <label htmlFor="task-title">Task title</label>
                <input
                  id="task-title"
                  type="text"
                  placeholder="Enter task title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={80}
                />

                <label htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  placeholder="Enter task description"
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                  maxLength={200}
                  rows={3}
                />

                <label htmlFor="task-priority">Priority</label>
                <select
                  id="task-priority"
                  value={priority}
                  onChange={(event) =>
                    setPriority(event.target.value as Task['priority'])
                  }
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>

                {error && <p className="form-error">{error}</p>}

                <button type="submit" className="primary-button">
                  Save Task
                </button>
              </form>
            </section>
          )}

          <section className="stats-grid">
            <StatCard
              title="Total Tasks"
              value={tasks.length}
              description="Tasks in your workspace"
            />

            <StatCard
              title="Completed"
              value={completedTasks}
              description="Tasks finished"
            />

            <StatCard
              title="Pending"
              value={pendingTasks}
              description="Tasks remaining"
            />
          </section>

          <section className="tasks-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR WORKLOAD</p>
                <h2>Today's Tasks</h2>
              </div>

              <span>{pendingTasks} remaining</span>
            </div>

            <div className="task-list">
              {tasks.length === 0 ? (
                <p>No tasks available. Add a task to get started.</p>
              ) : (
                tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    title={task.title}
                    description={task.description}
                    priority={task.priority}
                    completed={task.completed}
                    onToggle={() => handleToggleTask(task.id)}
                  />
                ))
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
