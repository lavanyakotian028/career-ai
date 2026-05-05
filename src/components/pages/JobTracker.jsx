import { useState } from 'react';
import { useJobs } from '../../hooks/useJobs';
import { useToast } from '../../hooks/useToast';
import Toast from '../ui/Toast';

const STATUS_BADGE = {
  saved:     'badge-amber',
  applied:   'badge-gray',
  interview: 'badge-blue',
  offer:     'badge-green',
  rejected:  'badge-red',
};

const ALL_STATUSES = ['saved', 'applied', 'interview', 'offer', 'rejected'];

const EMPTY_FORM = {
  title: '', company: '', location: '', salary: '', status: 'applied', notes: '',
};

function hashColor(str) {
  const palette = [
    '#1a1a2e','#0f3460','#533483','#2d6a4f',
    '#1b4332','#5c4033','#1a237e','#880e4f',
    '#004d40','#bf360c',
  ];
  let h = 0;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  return palette[Math.abs(h) % palette.length];
}

export default function JobTracker() {
  const { jobs, addJob, updateJob, removeJob } = useJobs();
  const { toasts, toast } = useToast();

  const [filter, setFilter]       = useState('all');
  const [showForm, setShowForm]   = useState(false);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const counts = ALL_STATUSES.reduce((a, s) => ({
    ...a, [s]: jobs.filter(j => j.status === s).length,
  }), {});

  const filtered = filter === 'all' ? jobs : jobs.filter(j => j.status === filter);

  const handleAdd = () => {
    if (!form.title.trim())   { setFormError('Job title is required.');   return; }
    if (!form.company.trim()) { setFormError('Company name is required.'); return; }
    addJob(form);
    setForm(EMPTY_FORM);
    setShowForm(false);
    setFormError('');
    toast('✓ Application added!');
  };

  const handleStatusChange = (id, status) => {
    updateJob(id, { status });
    toast(`Status updated to "${status}"`);
  };

  const handleRemove = (id, title) => {
    if (window.confirm(`Remove "${title}" from your tracker?`)) {
      removeJob(id);
      toast('Application removed');
    }
  };

  return (
    <div className="fade-in">
      <Toast toasts={toasts} />

      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24 }}>
        <div>
          <div className="section-title">Job Application Tracker</div>
          <div className="section-sub">
            Track every application from saved to offer — {jobs.length} total
          </div>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => { setShowForm(s => !s); setFormError(''); }}
        >
          {showForm ? '✕ Cancel' : '+ Add Application'}
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="card fade-in" style={{ marginBottom: 16, borderColor: 'var(--accent)', borderWidth: 1.5 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>New Application</div>
          <div className="grid-2" style={{ gap: 12 }}>
            {[
              { key:'title',    label:'Job title *',   placeholder:'Senior Frontend Engineer' },
              { key:'company',  label:'Company *',     placeholder:'Company name' },
              { key:'location', label:'Location',      placeholder:'Remote / City, Country' },
              { key:'salary',   label:'Salary range',  placeholder:'$120k – $150k' },
            ].map(({ key, label, placeholder }) => (
              <div className="form-group" key={key} style={{ marginBottom: 0 }}>
                <label className="label">{label}</label>
                <input
                  className="input"
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                />
              </div>
            ))}
          </div>

          <div className="form-group" style={{ marginTop: 12 }}>
            <label className="label">Initial status</label>
            <select
              className="select"
              value={form.status}
              onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
            >
              {ALL_STATUSES.map(s => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="label">Notes (optional)</label>
            <textarea
              className="textarea"
              style={{ minHeight: 70 }}
              placeholder="Recruiter contact, interview date, next steps, salary expectations..."
              value={form.notes}
              onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
            />
          </div>

          {formError && (
            <p style={{ fontSize: 13, color: 'var(--danger)', marginBottom: 10 }}>⚠ {formError}</p>
          )}

          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-primary" onClick={handleAdd}>Add Application</button>
            <button className="btn btn-secondary" onClick={() => { setShowForm(false); setFormError(''); }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filter + list */}
      <div className="card">
        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
          <span
            className={`chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({jobs.length})
          </span>
          {ALL_STATUSES.map(s => (
            <span
              key={s}
              className={`chip ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)} ({counts[s]})
            </span>
          ))}
        </div>

        {/* Job rows */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--muted)', fontSize: 14 }}>
            {filter === 'all'
              ? 'No applications yet — click "+ Add Application" to get started!'
              : `No applications with status "${filter}"`}
          </div>
        ) : (
          filtered.map(j => {
            const id = j.id || j._id;
            return (
              <div key={id} className="job-row">
                <div className="company-logo" style={{ background: hashColor(j.company) }}>
                  {j.company[0].toUpperCase()}
                </div>

                <div className="job-info">
                  <div className="job-title-text">{j.title}</div>
                  <div className="job-meta">
                    {j.company}
                    {j.location ? ` · ${j.location}` : ''}
                    {j.salary   ? ` · ${j.salary}`   : ''}
                    {j.date     ? ` · ${j.date}`      : ''}
                  </div>
                  {j.notes && (
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2, fontStyle: 'italic' }}>
                      📝 {j.notes}
                    </div>
                  )}
                </div>

                <select
                  className="select"
                  style={{ width: 'auto', padding: '5px 8px', fontSize: 12, flexShrink: 0 }}
                  value={j.status}
                  onChange={e => handleStatusChange(id, e.target.value)}
                >
                  {ALL_STATUSES.map(s => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>

                <span
                  className={`badge ${STATUS_BADGE[j.status] || 'badge-gray'}`}
                  style={{ flexShrink: 0 }}
                >
                  {j.status}
                </span>

                <button
                  onClick={() => handleRemove(id, j.title)}
                  title="Remove application"
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--muted)', fontSize: 20, padding: '2px 6px',
                    borderRadius: 6, lineHeight: 1, flexShrink: 0, transition: '.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
                >
                  ×
                </button>
              </div>
            );
          })
        )}

        {/* Summary footer */}
        {jobs.length > 0 && (
          <div style={{
            marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border)',
            display: 'flex', gap: 16, fontSize: 12, color: 'var(--muted)', flexWrap: 'wrap',
          }}>
            {ALL_STATUSES.map(s => counts[s] > 0 && (
              <span key={s}>
                <span className={`badge ${STATUS_BADGE[s]}`} style={{ marginRight: 4 }}>{s}</span>
                {counts[s]}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
