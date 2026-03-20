import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Rocket, LogOut, User as UserIcon } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 glass-card mx-6 mt-4 px-6 py-4 flex items-center justify-between rounded-2xl">
      <Link to="/" className="flex items-center gap-2 group">
        <Rocket className="w-6 h-6 text-emerald-500 group-hover:text-emerald-600 transition-colors" />
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-500">
          ICRS
        </span>
      </Link>

      <div className="flex items-center gap-6">
        {user ? (
          <>
            <Link to="/courses" className="text-slate-600 font-medium hover:text-emerald-600 transition-colors">Courses</Link>
            <Link to="/dashboard" className="text-slate-600 font-medium hover:text-emerald-600 transition-colors">Dashboard</Link>
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors border border-slate-200 shadow-sm">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <Link to="/auth" className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-all font-semibold shadow-[0_8px_15px_-5px_rgba(16,185,129,0.4)] hover:-translate-y-0.5">
            <UserIcon className="w-4 h-4" />
            <span>Sign In</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
