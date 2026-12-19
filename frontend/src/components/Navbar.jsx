import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar({ theme, toggleTheme }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const currentView = new URLSearchParams(location.search).get("view") || "all";
  const isDashboard = location.pathname === "/";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="workspace-brand">
        <div className="brand-icon">G</div>
        <span>GetFly Workspace</span>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">TASKS</p>

        <NavLink
          to="/?view=my"
          className={`nav-link ${isDashboard && currentView === "my" ? "active" : ""}`}
        >
          <span>▤</span> My Tasks
        </NavLink>

        <NavLink
          to="/?view=all"
          className={`nav-link ${isDashboard && currentView === "all" ? "active" : ""}`}
        >
          <span>◷</span> All Tasks
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <NavLink
          to="/profile"
          className="profile-link"
          title={`Signed in as ${user?.name || "your account"}`}
        >
          <div className="avatar" aria-hidden="true">
            {user?.name?.trim()?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="profile-info">
            <strong>{user?.name || "My account"}</strong>
            <small>Signed in</small>
          </div>
        </NavLink>

        <button className="nav-link theme-button" onClick={toggleTheme}>
          <span>{theme === "light" ? "☾" : "☀"}</span>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>

        <button className="nav-link logout-button" onClick={handleLogout}>
          <span>↪</span> Log out
        </button>
      </div>
    </aside>
  );
}

export default Navbar;
