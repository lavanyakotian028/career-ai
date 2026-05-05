import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const PAGE_TITLES = {
  '/':          'Dashboard',
  '/resume':    'Resume Analysis',
  '/careers':   'Career Paths',
  '/interview': 'Interview Prep',
  '/jobs':      'Job Tracker',
};

export default function Topbar() {
  const { pathname } = useLocation();
  const { user }     = useAuth();
  const firstName    = user?.name?.split(' ')[0] || 'there';

  return (
    <header style={{
      background: '#fff', borderBottom: '1px solid var(--border)',
      padding: '16px 28px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10,
      boxShadow: '0 1px 0 var(--border)',
    }}>
      <h2 style={{ fontSize:18, fontWeight:600, color:'var(--text)' }}>
        {PAGE_TITLES[pathname] || 'CareerAI'}
      </h2>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <span style={{ fontSize:13, color:'var(--muted)' }}>
          Welcome back,{' '}
          <strong style={{ color:'var(--text)', fontWeight:500 }}>{firstName}</strong> 👋
        </span>
      </div>
    </header>
  );
}
