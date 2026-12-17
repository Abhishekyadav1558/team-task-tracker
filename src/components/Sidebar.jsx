
import { NavLink } from 'react-router-dom';

function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`app-sidebar ${open ? 'sidebar-open' : ''}`}>
        <h4 className="sidebar-logo">TaskTracker</h4>

        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={onClose}
          >
            <i className="bi bi-grid"></i>
            Dashboard
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={onClose}
          >
            <i className="bi bi-folder"></i>
            Projects
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={onClose}
          >
            <i className="bi bi-check2-square"></i>
            Tasks
          </NavLink>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
