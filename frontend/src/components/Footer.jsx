import { Link, useLocation } from 'react-router-dom';
import { Rocket, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();

  if (location.pathname === '/auth') return null;

  return (
    <footer className="w-full border-t border-slate-200 bg-white/60 backdrop-blur-xl mt-auto z-20 relative">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <Rocket className="w-6 h-6 text-emerald-500 group-hover:text-emerald-600 transition-colors" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-500">
                ICRS
              </span>
            </Link>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
              Intelligent Course Recommendation System. Pioneering precision learning through deterministic algorithms and executive telemetry.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-emerald-500 transition-colors border border-slate-200 shadow-sm">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-sky-500 transition-colors border border-slate-200 shadow-sm">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-blue-600 transition-colors border border-slate-200 shadow-sm">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-500 font-medium">
              <li><Link to="/courses" className="hover:text-emerald-600 transition-colors">Course Gallery</Link></li>
              <li><Link to="/auth" className="hover:text-emerald-600 transition-colors">Student Authentication</Link></li>
              <li><Link to="/dashboard" className="hover:text-emerald-600 transition-colors">Executive Dashboard</Link></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">System Status</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-500 font-medium">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Privacy Database</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Terms of Protocol</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Cookie Architecture</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-medium tracking-wide">
            © {currentYear} ICRS Platform. All nodes strictly secured.
          </p>
          
          <div className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-600 shadow-sm">
            <span>Developed By: <span className="text-slate-900">Nitesh</span></span>
            <Heart className="w-3 h-3 text-red-500 animate-pulse ml-1 fill-red-500" />
          </div>
        </div>
      </div>
    </footer>
  );
}
