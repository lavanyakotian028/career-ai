import { useState } from 'react';
import { api } from '../../services/api';
import LoadingDots from '../ui/LoadingDots';
import EmptyState from '../ui/EmptyState';

const BADGE_MAP = {
  'Technical':     'badge-blue',
  'Behavioral':    'badge-green',
  'System Design': 'badge-amber',
  'Situational':   'badge-purple',
};

const FALLBACK_QUESTIONS = [
  {
    category: 'Technical',
    question: 'Explain the differences between REST and GraphQL APIs. When would you choose one over the other?',
    answer: "Mention REST's simplicity and wide tooling support vs GraphQL's precise data fetching and schema-first approach. Consider factors like over-fetching, team familiarity, mobile clients, and whether the API is public or internal. Cite a real project where this decision mattered.",
  },
  {
    category: 'Technical',
    question: 'Walk me through how you would debug a performance issue in a production web application.',
    answer: 'Describe a structured approach: reproduce the issue, use browser DevTools or server profiling, identify the bottleneck (network, CPU, memory, DB queries), apply targeted fixes (lazy loading, caching, query optimization), and verify with before/after metrics.',
  },
  {
    category: 'Technical',
    question: 'How do you ensure your code is maintainable and readable for future team members?',
    answer: 'Cover naming conventions, SOLID principles, writing self-documenting code, meaningful comments for "why not what", PR review culture, unit/integration tests as documentation, and ADRs for major architectural choices.',
  },
  {
    category: 'Behavioral',
    question: 'Tell me about a significant conflict you had with a teammate. How did you handle it and what was the outcome?',
    answer: 'Use STAR format. Demonstrate empathy by understanding their perspective first, describe how you initiated a direct but respectful conversation, show what compromise or solution was reached, and reflect on what you learned.',
  },
  {
    category: 'Behavioral',
    question: 'Describe a situation where you had to deliver a project under a very tight deadline. How did you prioritize?',
    answer: 'Show your prioritization framework (MoSCoW, impact vs effort), how you communicated scope trade-offs to stakeholders early, how you delegated if leading a team, and quantify the result.',
  },
  {
    category: 'System Design',
    question: 'Design a scalable URL shortening service (like bit.ly) that handles 100 million requests per day.',
    answer: 'Cover: base62 hashing for short codes, read-heavy architecture (CDN + Redis cache), PostgreSQL for persistence, horizontal scaling with load balancers, analytics pipeline (Kafka + ClickHouse), rate limiting, and custom domain support.',
  },
];

export default function InterviewPrep() {
  const [role, setRole]         = useState('');
  const [level, setLevel]       = useState('mid');
  const [questions, setQs]      = useState(null);
  const [loading, setLoading]   = useState(false);
  const [revealed, setRevealed] = useState({});

  const generate = async () => {
    if (!role.trim()) return;
    setLoading(true); setQs(null); setRevealed({});
    try {
      const data = await api.ai.getInterviewQs({ role, level });
      setQs(Array.isArray(data) ? data : FALLBACK_QUESTIONS);
    } catch {
      setQs(FALLBACK_QUESTIONS);
    } finally {
      setLoading(false);
    }
  };

  const toggleReveal = (i) =>
    setRevealed(prev => ({ ...prev, [i]: !prev[i] }));

  const levelLabel = {
    junior: 'Junior (0–2 yrs)',
    mid:    'Mid (2–5 yrs)',
    senior: 'Senior (5+ yrs)',
    lead:   'Lead / Manager',
  };

  return (
    <div className="fade-in">
      <div className="section-header">
        <div className="section-title">Interview Preparation</div>
        <div className="section-sub">
          Generate role-specific questions and practice with AI-suggested answer frameworks
        </div>
      </div>

      {/* Config bar */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: 1, minWidth: 200, marginBottom: 0 }}>
            <label className="label">Target role</label>
            <input
              className="input"
              placeholder="e.g. Senior React Developer, Data Engineer, Product Manager..."
              value={role}
              onChange={e => setRole(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && generate()}
            />
          </div>
          <div className="form-group" style={{ width: 190, marginBottom: 0 }}>
            <label className="label">Experience level</label>
            <select className="select" value={level} onChange={e => setLevel(e.target.value)}>
              <option value="junior">Junior (0–2 yrs)</option>
              <option value="mid">Mid (2–5 yrs)</option>
              <option value="senior">Senior (5+ yrs)</option>
              <option value="lead">Lead / Manager</option>
            </select>
          </div>
          <button
            className="btn btn-primary"
            onClick={generate}
            disabled={loading || !role.trim()}
            style={{ marginBottom: 0 }}
          >
            {loading
              ? <><LoadingDots color="#fff" /> Generating...</>
              : '🎯 Generate Questions'}
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px 24px' }}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>🤖</div>
          <p style={{ fontWeight: 500, marginBottom: 8, fontSize: 16 }}>
            Crafting your interview questions...
          </p>
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>
            Tailored for <strong>{role}</strong> · {levelLabel[level]}
          </p>
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
            <LoadingDots />
          </div>
        </div>
      ) : questions ? (
        <div className="card fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <div className="card-title">Interview Questions</div>
            <span className="badge badge-blue">{questions.length} questions</span>
          </div>
          <div className="card-sub">
            {role} · {levelLabel[level]} · Click "Show hint" to reveal AI-suggested answer frameworks
          </div>

          {/* Category legend */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
            {Object.entries(BADGE_MAP).map(([cat, cls]) => (
              <span key={cat} className={`badge ${cls}`}>{cat}</span>
            ))}
          </div>

          {questions.map((q, i) => (
            <div key={i} className="question-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span className={`badge ${BADGE_MAP[q.category] || 'badge-gray'}`}>
                  {q.category}
                </span>
                <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Question {i + 1} of {questions.length}
                </span>
              </div>
              <p style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.65, color: 'var(--text)' }}>
                {q.question}
              </p>
              {revealed[i] && (
                <div className="answer-hint fade-in">
                  <strong style={{
                    fontSize: 11, color: 'var(--accent)', display: 'block',
                    marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.5px',
                  }}>
                    💡 Suggested approach
                  </strong>
                  {q.answer}
                </div>
              )}
              <button
                className="btn btn-secondary btn-sm"
                style={{ marginTop: 12 }}
                onClick={() => toggleReveal(i)}
              >
                {revealed[i] ? '▲ Hide hint' : '▼ Show hint'}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="💬"
          title="Interview questions will appear here"
          sub="Enter a target role, choose your experience level, and generate personalized questions with AI answer frameworks"
        />
      )}
    </div>
  );
}
