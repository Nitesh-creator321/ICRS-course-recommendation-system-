import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Rocket } from 'lucide-react';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    education: "Bachelor's Degree",
    customEducation: '',
    institution: ''
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleToggle = () => {
    setIsLogin(!isLogin);
    setError('');
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        navigate('/courses');
      } else {
        const finalEducation = formData.education === 'Other' ? formData.customEducation : formData.education;
        await register(formData.name, formData.email, formData.password, finalEducation, formData.institution);
        setIsLogin(true);
        setFormData({ ...formData, password: '' });
        setMessage('Initialization successful. Please log in to your profile.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center">
      <div className="glass-card w-full max-w-md p-8 relative overflow-hidden rounded-2xl mx-4">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[40px]"></div>

        <div className="text-center space-y-2 mb-8 relative z-10">
          <Rocket className="w-8 h-8 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900">{isLogin ? 'Authenticate Station' : 'Initialize Profile'}</h2>
          <p className="text-sm text-slate-500 font-medium">
            {isLogin ? 'Enter credentials to resume your journey' : 'Register to begin your strategic roadmap'}
          </p>
        </div>

        {error && <div className="p-3 mb-6 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg relative z-10 font-medium">{error}</div>}
        {message && <div className="p-3 mb-6 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg relative z-10 font-medium">{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">Full Name</label>
              <input
                required
                type="text"
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                placeholder="John Doe"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          )}
          
          <div className="space-y-1">
            <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">Email Designation</label>
            <input
              required
              type="email"
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
              placeholder="john@enterprise.com"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">Security Credential</label>
            <input
              required
              type="password"
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
              placeholder="••••••••"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          {!isLogin && (
            <div className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">Education Level</label>
                <select
                  className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                  value={formData.education}
                  onChange={e => setFormData({ ...formData, education: e.target.value, institution: '' })}
                >
                  <option value="High School">High School</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Bachelor's Degree">Bachelor's Degree</option>
                  <option value="Master's Degree">Master's Degree</option>
                  <option value="PhD">PhD</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              {formData.education === 'Other' && (
                <div className="space-y-1">
                  <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">Specify Education</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                    placeholder="E.g. Associate Degree"
                    value={formData.customEducation}
                    onChange={e => setFormData({ ...formData, customEducation: e.target.value })}
                  />
                </div>
              )}

              {formData.education !== 'Other' && (
                <div className="space-y-1">
                  <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">College / School Name</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                    placeholder="E.g. Stanford University"
                    value={formData.institution}
                    onChange={e => setFormData({ ...formData, institution: e.target.value })}
                  />
                </div>
              )}
            </div>
          )}

          <button type="submit" className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-all mt-8 shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:-translate-y-0.5">
            {isLogin ? 'Engage Uplink' : 'Initialize Profile'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-500 relative z-10 font-medium">
          {isLogin ? "Don't have an access key? " : "Already initialized? "}
          <button type="button" onClick={handleToggle} className="text-emerald-600 hover:text-emerald-500 font-bold underline decoration-emerald-200 underline-offset-4">
            {isLogin ? 'Register Here' : 'Login Here'}
          </button>
        </div>
      </div>
    </div>
  );
}
