import './App.css'
import Sidebar from './components/sidebar'
function App() {
  return (
    <div className="app-layout">

     <Sidebar />

      {/* Main content */}
      <main className="main-content">

        <header className="topbar">
          <p>Personal Workspace</p>
          <div className="profile">R</div>
        </header>

        <section className="dashboard">

          <div className="welcome-section">
            <div>
              <p className="eyebrow">YOUR PERSONAL SPACE</p>
              <h1>Good morning!</h1>
              <p className="welcome-text">
                Let's make today productive.
              </p>
            </div>

            <button className="primary-button">
              + Add New Task
            </button>
          </div>

          {/* Summary cards */}
          <section className="stats-grid">

            <article className="stat-card">
              <p>Total Tasks</p>
              <h2>08</h2>
              <small>Tasks in your workspace</small>
            </article>

            <article className="stat-card">
              <p>Completed</p>
              <h2>03</h2>
              <small>Tasks finished</small>
            </article>

            <article className="stat-card">
              <p>Pending</p>
              <h2>05</h2>
              <small>Tasks remaining</small>
            </article>

          </section>

          {/* Today's tasks */}
          <section className="tasks-section">

            <div className="section-heading">
              <div>
                <h2>Today's Tasks</h2>
                <p>Your priorities for today.</p>
              </div>

              <a href="#">View all</a>
            </div>

            <div className="task-card">
              <div className="task-check"></div>
              <div className="task-details">
                <h3>Complete coursework research</h3>
                <p>Review requirements and prepare notes.</p>
              </div>
              <span className="priority high">High</span>
            </div>

            <div className="task-card">
              <div className="task-check"></div>
              <div className="task-details">
                <h3>Study React components</h3>
                <p>Practise JSX and reusable components.</p>
              </div>
              <span className="priority medium">Medium</span>
            </div>

            <div className="task-card">
              <div className="task-check completed"></div>
              <div className="task-details">
                <h3>Set up GitHub repository</h3>
                <p>Initialise the coursework project.</p>
              </div>
              <span className="priority low">Low</span>
            </div>

          </section>
        </section>
      </main>
    </div>
  )
}

export default App
