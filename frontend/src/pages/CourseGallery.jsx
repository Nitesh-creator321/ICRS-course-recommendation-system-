import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import client from '../api/client';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sparkles } from 'lucide-react';
import { getCourseImage } from '../utils/imageMapper';

export default function CourseGallery() {
  const { user, loading: authLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Web Dev', 'AI', 'Cybersecurity', 'Data Science', 'Fullstack'];

  useEffect(() => {
    fetchCourses();
  }, [filter]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const { data } = await client.get(`/courses${filter !== 'All' ? `?interest=${filter}` : ''}`);
      setCourses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return <div className="pt-20 text-center text-slate-500 font-medium">Authenticating...</div>;
  if (!user) return <Navigate to="/auth" />;

  return (
    <div className="space-y-10 pt-6 pb-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="space-y-2 relative z-10">
          <h1 className="text-4xl font-extrabold flex items-center gap-3 text-slate-900">Domain Discovery <Sparkles className="w-6 h-6 text-emerald-500"/></h1>
          <p className="text-slate-500 text-lg font-medium">Map your interests to specialized curriculum nodes.</p>
        </div>
        
        <div className="flex flex-wrap gap-2 relative z-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 border ${filter === cat ? 'bg-emerald-500 border-emerald-400 text-white shadow-[0_4px_15px_rgba(16,185,129,0.3)] scale-105' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map(i => <div key={i} className="rounded-2xl h-80 animate-pulse bg-slate-200/50 border border-slate-200"></div>)}
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <Search className="w-16 h-16 text-slate-300 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">No alignments found</h3>
          <p className="text-lg text-slate-500 font-medium">Try selecting a different domain filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <div 
              key={course._id} 
              onClick={() => navigate(`/courses/${course._id}`)}
              className="glass-card bg-white p-5 flex flex-col hover:-translate-y-2 hover:shadow-[0_15px_40px_-10px_rgba(16,185,129,0.2)] hover:border-emerald-500/30 transition-all duration-500 cursor-pointer group rounded-2xl"
            >
              
              <div className="relative h-56 w-full overflow-hidden rounded-xl mb-6 bg-slate-100 shadow-inner">
                <img 
                  src={getCourseImage(course)} 
                  alt={course.title} 
                  className="object-cover w-full h-full group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
                
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 z-10">
                  {course.tags.map(tag => (
                    <span key={tag} className="text-xs px-3 py-1 bg-white/90 backdrop-blur-md text-emerald-700 rounded-lg border border-emerald-100 font-bold tracking-wide shadow-sm">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="px-2 flex flex-col flex-1">
                <h3 className="text-xl font-extrabold mb-3 text-slate-900 group-hover:text-emerald-600 transition-colors duration-300">{course.title}</h3>
                <p className="text-slate-500 text-sm flex-1 mb-6 leading-relaxed line-clamp-3 font-medium">{course.description}</p>
                
                <Link to={`/courses/${course._id}`} className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-emerald-600 group-hover:text-emerald-500 font-bold uppercase tracking-wider text-xs transition-colors">
                  <span>View Strategic Roadmap</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
