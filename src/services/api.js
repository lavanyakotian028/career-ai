const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const req = async (path, opts = {}) => {
  const token = localStorage.getItem('careerai_token');
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...opts,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || 'Request failed');
  }
  return res.json();
};

export const api = {
  auth: {
    signup: (d) => req('/auth/signup', { method: 'POST', body: JSON.stringify(d) }),
    login:  (d) => req('/auth/login',  { method: 'POST', body: JSON.stringify(d) }),
  },
  ai: {
    analyzeResume:  (d) => req('/ai/resume',    { method: 'POST', body: JSON.stringify(d) }),
    getCareerPaths: (d) => req('/ai/careers',   { method: 'POST', body: JSON.stringify(d) }),
    getInterviewQs: (d) => req('/ai/interview', { method: 'POST', body: JSON.stringify(d) }),
  },
  jobs: {
    getAll:  ()      => req('/jobs'),
    create:  (d)     => req('/jobs',       { method: 'POST',   body: JSON.stringify(d) }),
    update:  (id, d) => req(`/jobs/${id}`, { method: 'PUT',    body: JSON.stringify(d) }),
    remove:  (id)    => req(`/jobs/${id}`, { method: 'DELETE' }),
  },
};
