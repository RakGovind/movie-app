import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <Link to="/" className="text-2xl font-bold text-netflix-red tracking-tight">
        MovieFlix
      </Link>

      <div className="flex items-center gap-4">
        {user && (
          <span className="text-sm text-gray-400 hidden sm:inline">
            {user.username}
          </span>
        )}
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-sm font-medium text-white bg-netflix-red hover:bg-red-600 rounded transition-colors duration-200"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
