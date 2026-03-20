import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import client from '../api/client';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, Trophy, User as UserIcon, Mail, GraduationCap, Building2, BookOpen, Rocket } from 'lucide-react';
import { getCourseImage } from '../utils/imageMapper';

export default function Dashboard() {
  const { user, loading: authLoading } = useContext(AuthContext);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboard();
    }
  }, [user]);

  const fetchDashboard = async () => {
    try {
      const { data } = await client.get('/enrollments/my-courses');
      setEnrollments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return <div className="pt-20 text-center text-slate-500 font-medium">Authenticating identity...</div>;
  if (!user) return <Navigate to="/auth" />;

  const validEnrollments = enrollments.filter(e => e.course);
  
  // Calculate aggregate metrics
  const totalCourses = validEnrollments.length;
  const totalCompletedNodes = validEnrollments.reduce((sum, e) => sum + (e.progressIndex || 0), 0);
  const totalPossibleNodes = validEnrollments.reduce((sum, e) => sum + (e.course.curriculum ? e.course.curriculum.length : 0), 0);
  const overallMastery = totalPossibleNodes === 0 ? 0 : Math.round((totalCompletedNodes / totalPossibleNodes) * 100);

  return (
    <div className="space-y-10 pt-6 pb-20 max-w-7xl mx-auto">
      {/* Executive Telemetry Header */}
      <div className="glass-card p-0 overflow-hidden relative border border-slate-200 shadow-sm rounded-2xl bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-emerald-50/50 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        
        <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-10">
          
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-[4px] border-emerald-100 flex items-center justify-center bg-white shadow-xl shadow-emerald-500/10 overflow-hidden z-10 relative">
              <UserIcon className="w-16 h-16 text-emerald-400 group-hover:scale-110 transition-transform duration-500" />
            </div>
          </div>

          <div className="flex-1 space-y-6 text-center md:text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Active User Setup
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">{user.name}</h1>
              <p className="text-emerald-600 font-medium mt-2 flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" /> {user.email}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200/60">
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><GraduationCap className="w-5 h-5"/></div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Education</p>
                  <p className="text-slate-800 font-bold">{user.education || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><Building2 className="w-5 h-5"/></div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Institution</p>
                  <p className="text-slate-800 font-bold line-clamp-1">{user.institution || 'Not specified'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-64 glass-card bg-emerald-50 border border-emerald-100 p-6 flex flex-col items-center justify-center space-y-3 rounded-2xl shadow-sm">
            <Trophy className="w-10 h-10 text-amber-500 mb-2" />
            <h3 className="text-slate-500 text-sm font-bold uppercase tracking-widest text-center">Global Mastery</h3>
            <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
              {overallMastery}%
            </div>
            <p className="text-xs text-emerald-700 font-medium text-center bg-emerald-100/50 px-3 py-1 rounded-full">
              Across {totalCourses} Active Protocols
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 relative z-10 w-full">
        <div className="flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-emerald-500" />
          <h2 className="text-2xl font-bold text-slate-900">Active Curriculum Directives</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3].map(i => <div key={i} className="h-64 rounded-2xl animate-pulse bg-slate-200/50 border border-slate-200"></div>)}
          </div>
        ) : validEnrollments.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <Rocket className="w-16 h-16 text-slate-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-slate-800 mb-2">No active Learnings detected</h3>
            <p className="text-lg text-slate-500 mb-8 font-medium">Head to the Domain Discovery sector to begin your journey.</p>
            <Link to="/courses" className="px-8 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-all shadow-[0_4px_15px_rgba(16,185,129,0.4)]">
              Explore Courses
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {validEnrollments.map(({ _id, course, status, progressIndex }) => {
              const totalNodes = course.curriculum ? course.curriculum.length : 1;
              const currentProgress = progressIndex || 0;
              const percent = Math.round((currentProgress / totalNodes) * 100);

              return (
                <Link to={`/courses/${course._id}`} key={_id} className="glass-card bg-white hover:-translate-y-2 transition-all duration-500 group overflow-hidden cursor-pointer border border-slate-200 hover:border-emerald-500/40 hover:shadow-[0_15px_40px_-10px_rgba(16,185,129,0.2)] rounded-2xl flex flex-col">
                  {/* Image Header wrapper */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img 
                      src={getCourseImage(course)} 
                      alt={course.title} 
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-1000 ease-out opacity-90 group-hover:opacity-100" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10"></div>
                    
                    <div className="absolute top-4 right-4 z-20">
                      <span className={`text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg font-bold border ${
                        status === 'Completed' ? 'bg-emerald-500/90 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 
                        'bg-amber-500/90 border-amber-400 text-white shadow-[0_0_15px_rgba(245,158,11,0.5)]'
                      }`}>
                        {status || 'Active'}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 z-20">
                      <h3 className="text-xl font-extrabold text-white group-hover:text-emerald-300 transition-colors drop-shadow-md line-clamp-2">{course.title}</h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                          <span>Trajectory Progress</span>
                          <span className="text-emerald-600">{percent}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                          <div 
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-1000 relative"
                            style={{ width: `${percent}%` }}
                          >
                            <div className="absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-white/30 to-transparent"></div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-emerald-600 font-bold text-sm">
                        <span className="uppercase tracking-widest">Resume Uplink</span>
                        <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
