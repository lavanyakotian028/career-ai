import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AuthScreen() {
  const [tab, setTab]       = useState('login');
  const [name, setName]     = useState('');
  const [email, setEmail]   = useState('demo@careerai.com');
  const [password, setPass] = useState('password123');
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const { login, signup } = useAuth();
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  // ── Validations ─────────────────────────────────
  if (tab === 'signup' && !name.trim()) {
    setError('Please enter your name.');
    return;
  }

  if (tab === 'signup' && name.trim().length < 2) {
    setError('Name must be at least 2 characters.');
    return;
  }

  if (!email.trim()) {
    setError('Please enter your email.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('Please enter a valid email address.');
    return;
  }

  if (!password) {
    setError('Please enter a password.');
    return;
  }

  if (password.length < 6) {
    setError('Password must be at least 6 characters.');
    return;
  }

  if (tab === 'signup' && !/(?=.*[a-zA-Z])(?=.*[0-9])/.test(password)) {
    setError('Password must contain at least one letter and one number.');
    return;
  }

  // ── Submit ───────────────────────────────────────
  setLoading(true);
  try {
    if (tab === 'login') await login(email, password);
    else                 await signup(name, email, password);
    navigate('/');
  } catch (err) {
    setError(err.message || 'Something went wrong. Please try again.');
  } finally {
    setLoading(false);
  }
};

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 50%, #1a1a2e 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'rgba(233,69,96,.06)', top:-150, right:-150, pointerEvents:'none' }} />
      <div style={{ position:'absolute', width:350, height:350, borderRadius:'50%', background:'rgba(15,52,96,.4)', bottom:-100, left:-100, pointerEvents:'none' }} />

      <div className="fade-in" style={{
        background: '#fff', borderRadius: 20, padding: '42px 38px',
        width: '100%', maxWidth: 430,
        boxShadow: '0 32px 80px rgba(0,0,0,.4)',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: 'linear-gradient(135deg, var(--accent), #c73652)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26, margin: '0 auto 12px',
            boxShadow: '0 8px 20px rgba(233,69,96,.3)',
          }}>⚡</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--brand)' }}>CareerAI</h1>
          <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 5 }}>
            Your AI-powered career guidance platform
          </p>
        </div>

        <div className="tab-bar">
          <div className={`tab-item ${tab === 'login'  ? 'active' : ''}`} onClick={() => { setTab('login');  setError(''); }}>Sign in</div>
          <div className={`tab-item ${tab === 'signup' ? 'active' : ''}`} onClick={() => { setTab('signup'); setError(''); }}>Sign up</div>
        </div>

        <form onSubmit={handleSubmit}>
          {tab === 'signup' && (
            <div className="form-group">
              <label className="label">Full name</label>
              <input className="input" placeholder="Alex Johnson" value={name} onChange={e => setName(e.target.value)} />
            </div>
          )}
          <div className="form-group">
            <label className="label">Email address</label>
            <input className="input" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••" value={password} onChange={e => setPass(e.target.value)} />
          </div>

          {error && (
            <div style={{ background:'#fee2e2', color:'#991b1b', padding:'10px 14px', borderRadius:8, fontSize:13, marginBottom:14 }}>
              ⚠ {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-full" disabled={loading} style={{ padding: 13, fontSize: 14, marginTop: 4 }}>
            {loading
              ? <><span className="loading-dots" style={{ color:'#fff' }}><span/><span/><span/></span> Please wait...</>
              : tab === 'login' ? '→ Sign in' : '→ Create account'}
          </button>
        </form>

        <p style={{ textAlign:'center', fontSize:13, color:'var(--muted)', marginTop:20 }}>
          {tab === 'login'
            ? <>New here?{' '}<span style={{ color:'var(--accent)', cursor:'pointer', fontWeight:500 }} onClick={() => { setTab('signup'); setError(''); }}>Create a free account</span></>
            : <>Already have an account?{' '}<span style={{ color:'var(--accent)', cursor:'pointer', fontWeight:500 }} onClick={() => { setTab('login'); setError(''); }}>Sign in</span></>}
        </p>

        {tab === 'login' && (
          <p style={{ textAlign:'center', fontSize:12, color:'var(--muted)', marginTop:10 }}>
            Demo: <code style={{ background:'#f3f4f6', padding:'2px 6px', borderRadius:4 }}>demo@careerai.com</code>
            {' '}/<code style={{ background:'#f3f4f6', padding:'2px 6px', borderRadius:4 }}>password123</code>
          </p>
        )}
      </div>
    </div>
  );
}
