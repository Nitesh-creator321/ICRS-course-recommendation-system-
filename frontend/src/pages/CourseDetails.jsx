import { useState, useEffect, useContext } from 'react';
import { createPortal } from 'react-dom';
import { useParams, useNavigate } from 'react-router-dom';
import client from '../api/client';
import { AuthContext } from '../context/AuthContext';
import Roadmap from '../components/Roadmap';
import { PlayCircle, Award, Clock, ArrowRight, ShieldCheck, Tag, TrendingUp, Building2, DollarSign, Map, User as UserIcon, Sparkles } from 'lucide-react';
import { getCourseImage } from '../utils/imageMapper';

const CursorParticles = () => {
  useEffect(() => {
    const canvas = document.getElementById('cursor-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrame;
    let particles = [];
    let isMoving = false;
    
    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);
    
    const handleMouseMove = (e) => {
      isMoving = true;
      // Add 2-3 sprinklers per mouse move
      for (let i = 0; i < 3; i++) {
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 8, // horizontal scatter
          vy: (Math.random() - 0.5) * 8 - 2, // upward initial pop
          life: 1, // 1 to 0
          color: Math.random() > 0.5 ? '#ffffff' : '#e5e7eb', // White or Light Gray
          size: Math.random() * 5 + 3
        });
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Iterate backwards so we can safely splice
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2; // gravity
        p.life -= 0.02; // lifetime fade out
        
        if (p.life <= 0 || p.y > canvas.height) {
          particles.splice(i, 1);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.life;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.closePath();
        }
      }
      
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      animationFrame = requestAnimationFrame(render);
    };
    render();
    
    return () => {
      window.removeEventListener('resize', setSize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas id="cursor-particles" className="absolute inset-0 z-[1001] pointer-events-none" />;
};

export default function CourseDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrollment, setEnrollment] = useState(null);
  const [applying, setApplying] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [toggleText, setToggleText] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const interval = setInterval(() => setToggleText(prev => !prev), 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchCourseAndStatus();
  }, [id, user]);

  useEffect(() => {
    if (showCelebration || showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showCelebration, showModal]);

  const fetchCourseAndStatus = async () => {
    try {
      const { data } = await client.get(`/courses/${id}`);
      setCourse(data);
      if (user) {
        const statusRes = await client.get(`/enrollments/${id}/status`);
        const fetchedEnrollment = statusRes.data.enrolled ? statusRes.data.enrollment : null;
        setEnrollment(fetchedEnrollment);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEnrollment = (newEnrollment) => {
    if (newEnrollment) {
      if (newEnrollment.status === 'Completed' && (!enrollment || enrollment.status !== 'Completed')) {
        setShowCelebration(true);
      }
      setEnrollment(newEnrollment);
    } else {
      fetchCourseAndStatus();
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    setApplying(true);
    try {
      const { data } = await client.post('/enrollments', { courseId: id });
      setEnrollment(data);
      setShowModal(true);
    } catch (err) {
      console.error(err);
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="pt-20 text-center text-slate-500 font-medium h-screen">Scanning databanks...</div>;
  if (!course) return <div className="pt-20 text-center text-rose-500 h-screen font-bold">Course record not found.</div>;

  return (
    <div className="max-w-7xl mx-auto pt-6 pb-20 space-y-12">
      
      {/* Hero Header */}
      <div className="relative rounded-3xl overflow-hidden glass-card border border-slate-200/60 shadow-lg bg-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={getCourseImage(course)} 
            alt={course.title} 
            className="w-full h-full object-cover opacity-[0.8] grayscale-[20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 max-w-4xl space-y-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {course.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 text-xs px-3 py-1 bg-emerald-500/20 backdrop-blur-md text-emerald-300 rounded-lg border border-emerald-400/30 uppercase tracking-widest font-bold">
                <Tag className="w-3 h-3" /> {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-md">
            {course.title}
          </h1>
          
          <p className="text-lg text-slate-300 leading-relaxed font-medium drop-shadow-sm max-w-2xl">
            {course.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-8 text-sm text-slate-300 font-bold uppercase tracking-wider">
            <div className="flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-600/50 backdrop-blur-sm">
              <Clock className="w-5 h-5 text-amber-400" />
              <span>12 Weeks Guided</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-600/50 backdrop-blur-sm">
              <Award className="w-5 h-5 text-emerald-400" />
              <span>Enterprise Certified</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column - Roadmap */}
        <div id="roadmap-section" className="lg:col-span-2 space-y-10 scroll-mt-24">
          <div className="glass-card bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[60px] pointer-events-none"></div>
            
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100 relative z-10">
              <h2 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
                <Map className="w-8 h-8 text-emerald-500" />
                Curriculum Blueprint
              </h2>
            </div>
            
            {course.curriculum && course.curriculum.length > 0 ? (
              <Roadmap curriculum={course.curriculum} enrollment={enrollment} onUpdate={handleUpdateEnrollment} />
            ) : (
              <div className="p-10 text-center rounded-xl bg-slate-50 border border-slate-200 shadow-inner">
                <ShieldCheck className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-medium">Curriculum blueprint is currently classified.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Status/Action Panel */}
        <div className="space-y-6">
          <div className="glass-card bg-emerald-700 p-8 rounded-2xl shadow-xl shadow-emerald-900/20 border border-emerald-600 relative overflow-hidden sticky top-28">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-400/20 rounded-full blur-[40px] pointer-events-none"></div>
            
            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
              Enrollment Hub
            </h3>
            
            {!user ? (
              <div className="space-y-4">
                <p className="text-emerald-100 text-sm font-medium">Authentication required to initiate curriculum protocol.</p>
                <button 
                  onClick={() => navigate('/auth')}
                  className="w-full py-4 rounded-xl bg-white text-emerald-700 font-bold tracking-wide hover:bg-emerald-50 transition-colors shadow-lg flex items-center justify-center gap-2 group"
                >
                  <UserIcon className="w-4 h-4" />
                  Authenticate Now
                </button>
              </div>
            ) : enrollment ? (
              <div className="space-y-6">
                <div className={`p-4 rounded-xl border shadow-inner text-center relative overflow-hidden transition-all duration-500 ${enrollment.status === 'Completed' ? 'bg-amber-500/10 border-amber-500/50' : 'bg-emerald-800/50 border-emerald-500'}`}>
                  <div className={`absolute top-0 opacity-20 right-0 w-32 h-32 rounded-full blur-[30px] pointer-events-none ${enrollment.status === 'Completed' ? 'bg-amber-500' : 'bg-emerald-400 animate-pulse'}`}></div>
                  
                  <div className="relative z-10 h-10 w-full overflow-hidden flex items-center justify-center mt-2">
                    {enrollment.status === 'Completed' ? (
                      <div className="flex items-center justify-center gap-3">
                        <Award className="w-6 h-6 text-amber-400 drop-shadow-sm" />
                        <p className="text-xl font-extrabold tracking-widest uppercase text-amber-400 drop-shadow-sm">
                          COMPLETED
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-[800ms] ease-[cubic-bezier(0.87,0,0.13,1)] ${toggleText ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
                          <p className="text-xl font-extrabold tracking-widest uppercase text-emerald-300">
                            STATUS
                          </p>
                        </div>
                        <div className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-[800ms] ease-[cubic-bezier(0.87,0,0.13,1)] ${!toggleText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                          <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                          </span>
                          <p className="text-xl font-extrabold tracking-wide text-white">
                            In Progress
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                
                {enrollment.status === 'Completed' ? (
                  <button className="w-full py-4 rounded-xl bg-amber-500 text-white font-bold tracking-wide shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2 cursor-default">
                    <Award className="w-5 h-5" /> Protocol Mastered
                  </button>
                ) : (
                  <button 
                    onClick={() => document.getElementById('roadmap-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full py-4 rounded-xl bg-white text-emerald-700 font-bold tracking-wide hover:bg-emerald-50 transition-all shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center gap-3 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-100/0 via-emerald-100/50 to-emerald-100/0 -translate-x-full group-hover:translate-x-full transition-transform duration-[800ms] ease-in-out"></div>
                    <Sparkles className="w-5 h-5 text-amber-500 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
                    <PlayCircle className="w-5 h-5 relative z-10 group-hover:scale-110 transition-transform text-emerald-600" /> 
                    <span className="relative z-10">Happy Learning</span>
                    <Sparkles className="w-5 h-5 text-amber-500 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-75" />
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-emerald-100 text-sm font-medium">Ready to begin this specialization trajectory?</p>
                <button 
                  onClick={handleApply}
                  disabled={applying}
                  className="w-full py-4 rounded-xl bg-white text-emerald-700 font-bold tracking-wide hover:bg-emerald-50 transition-colors shadow-lg shadow-black/10 flex items-center justify-center gap-2 disabled:opacity-50 group"
                >
                  {applying ? 'Initiating...' : 'Initialize Enrollment'}
                  {!applying && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
              </div>
            )}
            
            {/* Extended Course Metrics */}
            <div className="mt-8 pt-8 border-t border-emerald-600/50 space-y-4">
              <div className="flex items-start gap-4 p-3 bg-emerald-800/30 rounded-xl">
                <TrendingUp className="w-5 h-5 text-amber-300 mt-0.5" />
                <div>
                  <p className="text-xs text-emerald-200 uppercase tracking-widest font-bold">Market Demand</p>
                  <p className="text-white font-medium text-sm mt-1">{course.marketHype || 'Very High - Critical Enterprise Need'}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 bg-emerald-800/30 rounded-xl">
                <Building2 className="w-5 h-5 text-blue-300 mt-0.5" />
                <div>
                  <p className="text-xs text-emerald-200 uppercase tracking-widest font-bold">Target Placements</p>
                  <p className="text-white font-medium text-sm mt-1">{course.targetCompanies && course.targetCompanies.length > 0 ? course.targetCompanies.join(', ') : 'Google, Amazon, Meta, Microsoft'}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 bg-emerald-800/30 rounded-xl">
                <DollarSign className="w-5 h-5 text-green-300 mt-0.5" />
                <div>
                  <p className="text-xs text-emerald-200 uppercase tracking-widest font-bold">Projected CTC</p>
                  <p className="text-white font-medium text-sm mt-1">{course.expectedCTC || '$120k - $250k'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Celebration Modal via React Portal */}
      {showCelebration && createPortal(
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-lg overflow-hidden pointer-events-auto" style={{ top: 0, left: 0, right: 0, bottom: 0 }}>
          <CursorParticles />
          <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
            {/* Huge radial glow behind everything */}
            <div className="absolute w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-amber-500/20 rounded-full blur-[100px] animate-pulse"></div>
          </div>

          {/* Faux Confetti animations using glowing dots */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
             {[...Array(40)].map((_, i) => (
                <div key={i} className="absolute animate-bounce rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" 
                     style={{
                       backgroundColor: i % 2 === 0 ? '#ffffff' : '#e5e7eb', // White and Light Gray
                       width: Math.random() * 15 + 5 + 'px', 
                       height: Math.random() * 15 + 5 + 'px',
                       left: Math.random() * 100 + '%',
                       top: Math.random() * 100 + '%',
                       animationDuration: (Math.random() * 2 + 1) + 's',
                       animationDelay: Math.random() * 1 + 's',
                       opacity: Math.random() * 0.5 + 0.5
                     }}>
                </div>
             ))}
          </div>

          {/* Centered Modal Content */}
          <div className="glass-card z-20 w-full max-w-md bg-slate-900 p-8 sm:p-10 rounded-3xl border-2 border-amber-500/50 shadow-[0_0_50px_rgba(245,158,11,0.2)] relative overflow-hidden text-center transform transition-transform duration-500 max-h-[90vh] overflow-y-auto custom-scrollbar animate-in zoom-in duration-500 pointer-events-auto">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-amber-500/20 to-transparent pointer-events-none"></div>
            
            <div className="relative z-10 w-20 h-20 bg-amber-500/20 border border-amber-400/50 rounded-full flex items-center justify-center mx-auto mb-5 shadow-[0_0_30px_rgba(245,158,11,0.4)] animate-pulse">
              <Award className="w-10 h-10 text-amber-400" />
            </div>
            
            <h3 className="relative z-10 text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 mb-3 drop-shadow-md">
              PROTOCOL MASTERED
            </h3>
            <p className="relative z-10 text-amber-100/80 mb-8 font-medium text-sm sm:text-base leading-relaxed px-2">
              Congratulations! You have fully completed the <span className="font-bold text-amber-400">{course.title}</span> trajectory. Your skills have been irrevocably upgraded.
            </p>
            
            <button 
              onClick={() => setShowCelebration(false)}
              className="relative z-10 w-full py-3 sm:py-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-extrabold text-base sm:text-lg transition-all shadow-[0_5px_20px_rgba(245,158,11,0.5)] transform hover:-translate-y-1"
            >
              Claim Certification
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* Success Modal via React Portal */}
      {showModal && createPortal(
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm pointer-events-auto" style={{ top: 0, left: 0, right: 0, bottom: 0 }}>
          <div className="glass-card w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-2xl relative overflow-hidden text-center pointer-events-auto">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[40px] pointer-events-none"></div>
            
            <div className="w-20 h-20 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <ShieldCheck className="w-10 h-10 text-emerald-500" />
            </div>
            
            <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Enrollment Verified</h3>
            <p className="text-slate-500 mb-8 font-medium">Trajectory established. You may now access the curriculum modules.</p>
            
            <button 
              onClick={() => setShowModal(false)}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-all shadow-[0_4px_15px_rgba(16,185,129,0.3)]"
            >
              Acknowledge
            </button>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
