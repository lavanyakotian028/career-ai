import { useState } from 'react';
import { api } from '../../services/api';
import LoadingDots from '../ui/LoadingDots';
import EmptyState from '../ui/EmptyState';

const ALL_SKILLS = [
  'JavaScript','TypeScript','Python','Java','Go','Rust',
  'React','Vue','Angular','Node.js','Django','FastAPI',
  'SQL','PostgreSQL','MongoDB','Redis',
  'AWS','GCP','Azure','Docker','Kubernetes','Terraform',
  'Machine Learning','Data Analysis','Deep Learning','NLP',
  'Product Management','UX Design','Figma','Leadership',
  'GraphQL','REST APIs','Microservices','DevOps','Agile','CI/CD',
];

const FALLBACK = `Based on your profile, here are 4 strong career paths to consider:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Senior Full-Stack Engineer  ·  $140k–$180k
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Why it fits: Your JavaScript and React skills are directly applicable. Full-stack roles are in high demand at product-led companies.

Skills to add: TypeScript (1–2 months), System Design fundamentals, PostgreSQL optimization.

Action plan:
  → Build 2 end-to-end portfolio projects on GitHub
  → Apply to Series B+ startups via AngelList and LinkedIn
  → Target companies where engineers own product decisions

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. Engineering Manager  ·  $160k–$200k
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Why it fits: If you enjoy mentoring and coordination, the IC→EM transition is rewarding and well-compensated.

Skills to add: Situational leadership, roadmap planning, cross-functional communication.

Action plan:
  → Start mentoring 2–3 junior developers now
  → Volunteer to lead your next sprint retrospective
  → Read "The Manager's Path" by Camille Fournier

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. Solutions Architect  ·  $150k–$190k
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Why it fits: Deep technical + communication skills. Enterprise clients pay premium for trusted advisors.

Skills to add: AWS Solutions Architect certification, enterprise integration patterns, pre-sales experience.

Action plan:
  → Earn AWS SAA certification in 2–3 months (A Cloud Guru)
  → Shadow a solutions engineer at your current company
  → Apply at cloud consulting firms (Slalom, Accenture, Thoughtworks)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. ML/AI Engineer  ·  $160k–$220k
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Why it fits: If you have Python skills, pivoting to ML engineering is realistic within 6–12 months.

Skills to add: PyTorch or TensorFlow, MLOps (MLflow, Weights & Biases), LLM APIs.

Action plan:
  → Complete fast.ai Practical Deep Learning course (free)
  → Build an LLM-powered side project using OpenAI or Anthropic API
  → Target AI-first startups and Big Tech AI teams

Recommendation: Pick ONE path and commit to a 90-day skill sprint rather than pursuing all simultaneously.`;

export default function CareerPaths() {
  const [role, setRole]       = useState('');
  const [skills, setSkills]   = useState([]);
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleSkill = (s) =>
    setSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const getSuggestions = async () => {
    if (!role.trim() && skills.length === 0) return;
    setLoading(true); setResult(null);
    try {
      const data = await api.ai.getCareerPaths({ role, skills });
      setResult(data.suggestions);
    } catch {
      setResult(FALLBACK);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="section-header">
        <div className="section-title">Career Path Explorer</div>
        <div className="section-sub">
          Discover roles aligned with your skills and get personalized AI roadmaps
        </div>
      </div>

      <div className="grid-2">
        {/* Left: Profile input */}
        <div className="card">
          <div className="card-title">Your Profile</div>
          <div className="card-sub">Tell us about yourself for personalized suggestions</div>

          <div className="form-group">
            <label className="label">Current or target role</label>
            <input
              className="input"
              placeholder="e.g. Frontend Developer, Data Scientist, Product Manager..."
              value={role}
              onChange={e => setRole(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && getSuggestions()}
            />
          </div>

          <div className="form-group">
            <label className="label">Your skills — select all that apply</label>
            <div style={{ marginTop: 8, lineHeight: 2.2 }}>
              {ALL_SKILLS.map(s => (
                <span
                  key={s}
                  className={`chip ${skills.includes(s) ? 'active' : ''}`}
                  onClick={() => toggleSkill(s)}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {skills.length > 0 && (
            <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>
              {skills.length} skill{skills.length !== 1 ? 's' : ''} selected ·{' '}
              <span
                style={{ color: 'var(--accent)', cursor: 'pointer' }}
                onClick={() => setSkills([])}
              >
                Clear all
              </span>
            </p>
          )}

          <button
            className="btn btn-primary"
            onClick={getSuggestions}
            disabled={loading || (!role.trim() && skills.length === 0)}
          >
            {loading
              ? <><LoadingDots color="#fff" /> Finding paths...</>
              : '🚀 Explore Career Paths'}
          </button>
        </div>

        {/* Right: Results */}
        <div>
          {loading ? (
            <div className="card" style={{ textAlign: 'center', padding: '60px 24px' }}>
              <div style={{ fontSize: 44, marginBottom: 14 }}>🤖</div>
              <p style={{ fontWeight: 500, marginBottom: 8, fontSize: 16 }}>
                Finding best career paths...
              </p>
              <p style={{ fontSize: 13, color: 'var(--muted)' }}>
                Matching your profile with market opportunities and salary data
              </p>
              <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
                <LoadingDots />
              </div>
            </div>
          ) : result ? (
            <div className="card fade-in">
              <div className="card-title">Recommended Paths</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 14 }}>
                Personalized for:{' '}
                {[role, ...skills.slice(0, 3)].filter(Boolean).join(', ') || 'your profile'}
              </div>
              <div className="ai-response">
                <div className="ai-response-header">✦ AI Career Guidance</div>
                {result}
              </div>
            </div>
          ) : (
            <EmptyState
              icon="🎯"
              title="Career paths will appear here"
              sub="Enter your current role, select your skills, and click Explore Career Paths for personalized AI recommendations"
            />
          )}
        </div>
      </div>
    </div>
  );
}
