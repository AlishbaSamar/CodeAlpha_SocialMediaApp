import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = ({ theme, setTheme }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="border-b border-slate-200 shadow-sm bg-white/70 backdrop-blur-md dark:bg-slate-900/60 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link to="/" className="font-bold text-xl text-gradient">SocialApp</Link>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="rounded-full border px-3 py-1 text-xs font-medium bg-white/80 dark:bg-slate-800/80"
          >
            {theme === 'light' ? '🌙 Night' : '☀️ Day'}
          </button>

          {user ? (
            <>
              <Link to={`/profile/${user._id}`} className="px-3 py-2 rounded bg-sky-500 text-white">Profile</Link>
              <button onClick={handleLogout} className="px-3 py-2 bg-rose-500 text-white rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 text-slate-600 hover:text-sky-700">Login</Link>
              <Link to="/register" className="px-3 py-2 bg-sky-500 text-white rounded">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
