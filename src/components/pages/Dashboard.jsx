import { useNavigate } from 'react-router-dom';
import { useJobs } from '../../hooks/useJobs';
import SkillBar from '../ui/SkillBar';

const STATUS_BADGE = {
  applied:   'badge-gray',
  interview: 'badge-blue',
  offer:     'badge-green',
  rejected:  'badge-red',
  saved:     'badge-amber',
};

function hashColor(str) {
  const palette = ['#1a1a2e','#0f3460','#533483','#2d6a4f','#1b4332','#5c4033','#1a237e','#880e4f'];
  let h = 0;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  return palette[Math.abs(h) % palette.length];
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { jobs }  = useJobs();

  const counts = jobs.reduce((acc, j) => {
    acc[j.status] = (acc[j.status] || 0) + 1;
    return acc;
  }, {});
  const total = jobs.length || 1;
  const rate  = Math.round(((counts.interview || 0) / total) * 100);

  const stats = [
    { num: jobs.length,          label: 'Applications',   badge: 'badge-blue',   badgeText: 'Total tracked', color: 'var(--info)'    },
    { num: counts.interview || 0, label: 'Interviews',    badge: 'badge-purple', badgeText: 'In progress',   color: '#8b5cf6'        },
    { num: counts.offer || 0,     label: 'Offers',        badge: 'badge-green',  badgeText: 'Received',      color: 'var(--success)' },
    { num: `${rate}%`,            label: 'Interview Rate', badge: 'badge-amber', badgeText: 'Conversion',    color: 'var(--accent)'  },
  ];

  const quickActions = [
    { label: '📄 Analyze Resume',  to: '/resume'    },
    { label: '🚀 Career Paths',    to: '/careers'   },
    { label: '💬 Interview Prep',  to: '/interview' },
    { label: '📋 Track a Job',     to: '/jobs'      },
  ];

  const pipeline = [
    { label: 'Applied',   count: counts.applied   || 0, color: 'var(--info)'    },
    { label: 'Interview', count: counts.interview  || 0, color: '#8b5cf6'        },
    { label: 'Offer',     count: counts.offer      || 0, color: 'var(--success)' },
    { label: 'Rejected',  count: counts.rejected   || 0, color: 'var(--muted)'   },
  ];

  return (
    <div className="fade-in">
      <div className="section-header">
        <div className="section-title">Your Career Overview</div>
        <div className="section-sub">Here's what's happening with your job search today</div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-num" style={{ color: s.color }}>{s.num}</div>
            <div className="stat-label">{s.label}</div>
            <span className={`badge ${s.badge}`} style={{ marginTop: 8, display: 'inline-flex' }}>
              {s.badgeText}
            </span>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* Quick actions */}
        <div className="card">
          <div className="card-title">Quick Actions</div>
          <div className="card-sub">Jump into your most-used features</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {quickActions.map(a => (
              <button key={a.to} className="btn btn-outline btn-sm" onClick={() => navigate(a.to)}>
                {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pipeline */}
        <div className="card">
          <div className="card-title">Application Pipeline</div>
          <div className="card-sub">Current status breakdown</div>
          {pipeline.map(p => (
            <SkillBar
              key={p.label}
              label={p.label}
              value={Math.round((p.count / total) * 100)}
              color={p.color}
            />
          ))}
        </div>
      </div>

      {/* Recent applications */}
      <div className="card">
        <div className="card-title">Recent Applications</div>
        <div className="card-sub">Your latest job applications</div>

        {jobs.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '28px 0', fontSize: 13 }}>
            No applications yet.{' '}
            <span
              style={{ color: 'var(--accent)', cursor: 'pointer' }}
              onClick={() => navigate('/jobs')}
            >
              Add your first one →
            </span>
          </p>
        ) : (
          jobs.slice(0, 5).map(j => (
            <div key={j.id || j._id} className="job-row">
              <div className="company-logo" style={{ background: hashColor(j.company) }}>
                {j.company[0].toUpperCase()}
              </div>
              <div className="job-info">
                <div className="job-title-text">{j.title}</div>
                <div className="job-meta">{j.company} · {j.location}</div>
              </div>
              <span className={`badge ${STATUS_BADGE[j.status] || 'badge-gray'}`}>
                {j.status}
              </span>
            </div>
          ))
        )}

        {jobs.length > 0 && (
          <button
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 14 }}
            onClick={() => navigate('/jobs')}
          >
            View all {jobs.length} applications →
          </button>
        )}
      </div>
    </div>
  );
}
