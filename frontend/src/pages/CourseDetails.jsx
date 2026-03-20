import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import client from '../api/client';
import { AuthContext } from '../context/AuthContext';
import Roadmap from '../components/Roadmap';
import { PlayCircle, Award, Clock, ArrowRight, ShieldCheck, Tag, TrendingUp, Building2, DollarSign } from 'lucide-react';
import { getCourseImage } from '../utils/imageMapper';

export default function CourseDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrollment, setEnrollment] = useState(null);
  const [applying, setApplying] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchCourseAndStatus();
  }, [id, user]);

  const fetchCourseAndStatus = async () => {
    try {
      const { data } = await client.get(`/courses/${id}`);
      setCourse(data);
      if (user) {
        const statusRes = await client.get(`/enrollments/status/${id}`);
        setEnrollment(statusRes.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    setApplying(true);
    try {
      const { data } = await client.post('/enrollments/apply', { courseId: id });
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
        <div className="lg:col-span-2 space-y-10">
          <div className="glass-card bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[60px] pointer-events-none"></div>
            
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100 relative z-10">
              <h2 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
                <Map className="w-8 h-8 text-emerald-500" />
                Curriculum Blueprint
              </h2>
            </div>
            
            {course.curriculum && course.curriculum.length > 0 ? (
              <Roadmap curriculum={course.curriculum} enrollment={enrollment} onUpdate={fetchCourseAndStatus} />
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
              Access Terminal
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
                <div className="bg-emerald-800/50 p-4 rounded-xl border border-emerald-500 shadow-inner text-center">
                  <p className="text-xs text-emerald-200 uppercase font-bold tracking-widest mb-1">Status</p>
                  <p className="text-xl font-extrabold text-white tracking-wide">{enrollment.status}</p>
                </div>
                
                {enrollment.status === 'Completed' ? (
                  <button className="w-full py-4 rounded-xl bg-amber-500 text-white font-bold tracking-wide shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2 cursor-default">
                    <Award className="w-5 h-5" /> Protocol Mastered
                  </button>
                ) : (
                  <button className="w-full py-4 rounded-xl bg-white text-emerald-700 font-bold tracking-wide hover:bg-emerald-50 transition-colors shadow-lg shadow-black/10 flex items-center justify-center gap-2 group">
                    <PlayCircle className="w-5 h-5" /> 
                    <span>Resume Protocol</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="glass-card w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-2xl relative overflow-hidden text-center">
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
        </div>
      )}
    </div>
  );
}
