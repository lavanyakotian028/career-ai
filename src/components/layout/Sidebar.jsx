import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/',          label: 'Dashboard',       icon: '⊞' },
  { to: '/resume',    label: 'Resume Analysis', icon: '📄' },
  { to: '/careers',   label: 'Career Paths',    icon: '🚀' },
  { to: '/interview', label: 'Interview Prep',  icon: '💬' },
  { to: '/jobs',      label: 'Job Tracker',     icon: '📋' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside style={{
      width: 245, background: 'var(--brand)', color: '#fff',
      display: 'flex', flexDirection: 'column',
      height: '100vh', flexShrink: 0,
    }}>
      <div style={{ padding: '26px 22px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: 'linear-gradient(135deg, var(--accent), #c73652)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}>⚡</div>
          <div>
            <div style={{ fontSize:17, fontWeight:700, color:'#fff', fontFamily:"'Syne',sans-serif" }}>CareerAI</div>
            <div style={{ fontSize:10, color:'rgba(255,255,255,.4)', letterSpacing:'1.5px', textTransform:'uppercase' }}>Guidance Platform</div>
          </div>
        </div>
      </div>

      <nav style={{ flex:1, padding:'18px 0', overflowY:'auto' }}>
        <p style={{ fontSize:10, letterSpacing:'1.5px', textTransform:'uppercase', color:'rgba(255,255,255,.3)', padding:'0 22px 10px' }}>
          Navigation
        </p>
        {NAV_ITEMS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 11,
              padding: '11px 22px', fontSize: 14, textDecoration: 'none', transition: 'all .2s',
              color:      isActive ? '#fff' : 'rgba(255,255,255,.6)',
              background: isActive ? 'rgba(233,69,96,.18)' : 'transparent',
              borderLeft: isActive ? '3px solid var(--accent)' : '3px solid transparent',
              fontWeight: isActive ? 500 : 400,
            })}
          >
            <span style={{ fontSize:17, lineHeight:1 }}>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding:'16px 22px', borderTop:'1px solid rgba(255,255,255,.08)', display:'flex', alignItems:'center', gap:10 }}>
        <div style={{
          width:36, height:36, borderRadius:'50%', background:'var(--accent)',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontWeight:700, fontSize:13, flexShrink:0,
        }}>{initials}</div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:13, fontWeight:500, color:'#fff', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
            {user?.name || 'User'}
          </div>
          <div style={{ fontSize:11, color:'rgba(255,255,255,.4)' }}>Career Seeker</div>
        </div>
        <button
          onClick={handleLogout}
          title="Logout"
          style={{ background:'none', border:'none', color:'rgba(255,255,255,.4)', cursor:'pointer', fontSize:17, padding:'4px 6px', borderRadius:6, transition:'.2s', lineHeight:1 }}
          onMouseEnter={e => e.currentTarget.style.color='#fff'}
          onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,.4)'}
        >↩</button>
      </div>
    </aside>
  );
}
