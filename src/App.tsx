
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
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
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Task['priority']>('Medium')
  const [error, setError] = useState('')

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null)

  // Load tasks from JSON
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoading(true)
        setFetchError('')

        const response = await fetch('/tasks.json')

        if (!response.ok) {
          throw new Error('Failed to load tasks')
        }

        const data: Task[] = await response.json()
        setTasks(data)
      } catch (err) {
        console.error(err)
        setFetchError('Unable to load tasks. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  // Complete or uncomplete a task
  const handleToggleTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  // Open edit form with existing information
  const handleEditTask = (task: Task) => {
    setEditingTaskId(task.id)
    setTitle(task.title)
    setDescription(task.description)
    setPriority(task.priority)
    setShowForm(true)
    setError('')
  }

  // Delete task with confirmation
  const handleDeleteTask = (taskId: number) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    )

    if (!confirmed) return

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    )

    // Close edit form if the deleted task was being edited
    if (editingTaskId === taskId) {
      resetForm()
    }
  }

  // Add or update task
  const handleSaveTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!title.trim()) {
      setError('Please enter a task title.')
      return
    }

    if (title.trim().length < 3) {
      setError('Title must contain at least 3 characters.')
      return
    }

    if (!description.trim()) {
      setError('Please enter a task description.')
      return
    }

    if (editingTaskId !== null) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                title: title.trim(),
                description: description.trim(),
                priority,
              }
            : task
        )
      )
    } else {
      const newTask: Task = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        priority,
        completed: false,
      }

      setTasks((currentTasks) => [...currentTasks, newTask])
    }

    resetForm()
  }

  // Reset form
  const resetForm = () => {
    setTitle('')
    setDescription('')
    setPriority('Medium')
    setError('')
    setEditingTaskId(null)
    setShowForm(false)
  }

  const completedTasks = tasks.filter((task) => task.completed).length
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
                if (showForm) {
                  resetForm()
                } else {
                  setShowForm(true)
                  setError('')
                }
              }}
            >
              {showForm ? 'Cancel' : '+ Add New Task'}
            </button>
          </section>

          {showForm && (
            <section className="add-task-form">
              <h2>
                {editingTaskId !== null ? 'Edit task' : 'Create a new task'}
              </h2>

              <form onSubmit={handleSaveTask}>
                <label htmlFor="task-title">Task title</label>
                <input
                  id="task-title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Enter task title"
                  maxLength={80}
                />

                <label htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Enter task description"
                  rows={3}
                  maxLength={200}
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
                  {editingTaskId !== null ? 'Save Changes' : 'Save Task'}
                </button>

                <button type="button" onClick={resetForm}>
                  Cancel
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
              {loading ? (
                <p>Loading tasks...</p>
              ) : fetchError ? (
                <p className="form-error">{fetchError}</p>
              ) : tasks.length === 0 ? (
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
                    onEdit={() => handleEditTask(task)}
                    onDelete={() => handleDeleteTask(task.id)}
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
