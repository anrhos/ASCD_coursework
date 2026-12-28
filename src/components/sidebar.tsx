function Sidebar(){
    return(
        <aside className = "sidebar">
            <div className = "brand">
                <span className = "brand-icon">D</span>
                <span>Daybook</span>
            </div>

            <nav className = "Navigation">
                <p className = "nav-heading">MENU</p>
                <a href="#" className="nav-link active">
                    <span>⌂</span>
                    Dashboard
                </a>
                <a href="#" className="nav-link">
                    <span>☷</span>
                    My Tasks
                </a>
                <a href="#" className="nav-link">
                    <span>▦</span>
                    Calender
                </a>
            </nav>
            <div className="sidebar-button">
                <p>Stay organised.</p>
                <small>One day at a time.</small>
            </div>
        </aside>
    )
}
export default Sidebar