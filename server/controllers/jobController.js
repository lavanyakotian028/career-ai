import Job from '../models/Job.js';

/* ── Get all jobs for user ───────────────────────────── */
export const getJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ user: req.user._id }).sort({ appliedAt: -1 });
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

/* ── Create a job ────────────────────────────────────── */
export const createJob = async (req, res, next) => {
  try {
    const { title, company, location, salary, status, notes } = req.body;
    if (!title || !company) {
      return res.status(400).json({ message: 'Title and company are required' });
    }
    const job = await Job.create({
      user: req.user._id,
      title, company, location, salary, status, notes,
    });
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
};

/* ── Update a job ────────────────────────────────────── */
export const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    next(err);
  }
};

/* ── Delete a job ────────────────────────────────────── */
export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ message: 'Job removed successfully' });
  } catch (err) {
    next(err);
  }
};
