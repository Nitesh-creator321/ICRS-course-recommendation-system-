import { Link } from 'react-router-dom';
import { BookOpen, Map, Zap, ArrowRight, Activity } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center pt-28 pb-10 space-y-40 w-full relative">
      
      {/* Full Width Absolute Background Hero Image */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[100vw] h-[900px] pointer-events-none -z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-slate-50/80 z-10 transition-colors"></div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-50 to-transparent z-10"></div>
        <img 
          src="/hero-bg.png" 
          alt="Deep Space Technology Background"
          className="w-full h-full object-cover opacity-[0.15] animate-pulse ease-in-out duration-[3000ms] grayscale-[20%]"
        />
      </div>

      {/* Hero Section Content */}
      <section className="text-center space-y-8 max-w-4xl px-4 relative z-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-700 text-sm font-bold mb-6 tracking-wide shadow-sm shadow-emerald-500/10">
          <Zap className="w-4 h-4 text-emerald-500" />
          <span>Next-Generation EdTech Architecture</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-slate-900 drop-shadow-sm">
          Achieve <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">Precision Learning</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
          Neural Matching technology connecting your unique professional interests with strategic educational roadmaps tailored for mastery in the modern enterprise.
        </p>
        <div className="flex items-center justify-center gap-4 pt-8">
          <Link to="/auth" className="px-10 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-all shadow-[0_8px_25px_-5px_rgba(16,185,129,0.5)] hover:shadow-[0_10px_35px_-5px_rgba(16,185,129,0.7)] flex items-center gap-3 group hover:-translate-y-1">
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
          </Link>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="w-full max-w-[1200px] mx-auto space-y-16 px-4 relative z-20">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900">Core Capabilities</h2>
          <p className="text-slate-500 text-lg font-medium">Engineered for maximal cognitive retention and career trajectory alignment.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-10 space-y-6 hover:-translate-y-2 transition-transform duration-500 group">
            <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform shadow-sm">
              <Map className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Strategic Roadmaps</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Step-by-step curriculum node traversal ensuring foundational prerequisites are met before advanced theoretical constructs.
            </p>
          </div>
          
          <div className="glass-card p-10 space-y-6 hover:-translate-y-2 transition-transform duration-500 group">
            <div className="w-14 h-14 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform shadow-sm">
              <BookOpen className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Dynamic Discovery</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              A responsive, filterable gallery matching specialized courses to your precise categorical domains of interest.
            </p>
          </div>
          
          <div className="glass-card p-10 space-y-6 hover:-translate-y-2 transition-transform duration-500 group">
            <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform shadow-sm">
              <Activity className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Progress Telemetry</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Real-time intelligence on your learning journey, mapping completed nodes against total curriculum requirements.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
