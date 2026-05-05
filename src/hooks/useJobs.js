import { useState, useCallback } from 'react';

const STORAGE_KEY = 'careerai_jobs';

const DEFAULT_JOBS = [
  { id: 1, title: 'Senior Frontend Engineer', company: 'Stripe',  location: 'Remote',        status: 'applied',   date: '2024-01-15', salary: '$160k', notes: '' },
  { id: 2, title: 'Product Designer',         company: 'Figma',   location: 'San Francisco', status: 'interview', date: '2024-01-18', salary: '$145k', notes: 'Recruiter: Sarah' },
  { id: 3, title: 'Full Stack Developer',     company: 'Vercel',  location: 'Remote',        status: 'offer',     date: '2024-01-10', salary: '$155k', notes: 'Offer deadline Jan 30' },
  { id: 4, title: 'React Developer',          company: 'Shopify', location: 'Remote',        status: 'rejected',  date: '2024-01-08', salary: '$130k', notes: '' },
];

function load() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_JOBS;
  } catch {
    return DEFAULT_JOBS;
  }
}

function save(jobs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}

export function useJobs() {
  const [jobs, setJobs] = useState(load);

  const addJob = useCallback((job) => {
    const newJob = {
      ...job,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: job.status || 'applied',
      notes: job.notes || '',
    };
    setJobs(prev => {
      const updated = [newJob, ...prev];
      save(updated);
      return updated;
    });
    return newJob;
  }, []);

  const updateJob = useCallback((id, updates) => {
    setJobs(prev => {
      const updated = prev.map(j =>
        (j.id === id || j._id === id) ? { ...j, ...updates } : j
      );
      save(updated);
      return updated;
    });
  }, []);

  const removeJob = useCallback((id) => {
    setJobs(prev => {
      const updated = prev.filter(j => j.id !== id && j._id !== id);
      save(updated);
      return updated;
    });
  }, []);

  return { jobs, addJob, updateJob, removeJob };
}
