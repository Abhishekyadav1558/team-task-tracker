
import { useNavigate } from 'react-router-dom';

function Header({ onMenuClick }) {
  const navigate = useNavigate();

  const handleLogout = () => {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser');

  navigate('/', { replace: true });
  };

  return (
    <header className="app-header">
      <button
        className="menu-toggle"
        onClick={onMenuClick}
        aria-label="Toggle navigation"
      >
        <i className="bi bi-list"></i>
      </button>

      <h5 className="mb-0">Team Task Tracker</h5>

      <button
        className="btn btn-outline-danger btn-sm"
        onClick={handleLogout}
      >
        <i className="bi bi-box-arrow-right me-1"></i>
        Logout
      </button>
    </header>
  );
}

export default Header;
