import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

/* ── Resume Analysis ─────────────────────────────────── */
export const analyzeResume = async (req, res, next) => {
  try {
    const { resumeText } = req.body;
    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ message: 'Resume text is too short' });
    }

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: `Analyze this resume and return ONLY a valid JSON object with no markdown or extra text:
{
  "score": <overall score 0-100>,
  "impact": <0-100 score for impact and achievements>,
  "skillsScore": <0-100 score for skills relevance>,
  "formatting": <0-100 score for formatting and clarity>,
  "ats": <0-100 score for ATS compatibility>,
  "skills": [<array of 8-12 key skills as short strings>],
  "feedback": "<3-5 sentences of actionable feedback as plain text>"
}

Resume:
${resumeText.slice(0, 3000)}`,
      }],
    });

    const raw = msg.content[0].text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(raw);
    res.json(parsed);
  } catch (err) {
    next(err);
  }
};

/* ── Career Suggestions ──────────────────────────────── */
export const getCareerSuggestions = async (req, res, next) => {
  try {
    const { role, skills } = req.body;
    if (!role && (!skills || skills.length === 0)) {
      return res.status(400).json({ message: 'Role or skills are required' });
    }

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: `You are a senior career advisor. Based on this profile, suggest 3-4 specific career paths with detailed, actionable advice.

Current/Target Role: ${role || 'Not specified'}
Skills: ${skills?.join(', ') || 'Not specified'}

For each path include:
- Role name and salary range
- Why it fits this person's profile
- Top 3 skills to add
- A concrete 3-step action plan

Keep response under 500 words. Use plain text with line breaks. No markdown symbols.`,
      }],
    });

    res.json({ suggestions: msg.content[0].text });
  } catch (err) {
    next(err);
  }
};

/* ── Interview Questions ─────────────────────────────── */
export const generateInterviewQuestions = async (req, res, next) => {
  try {
    const { role, level } = req.body;
    if (!role) {
      return res.status(400).json({ message: 'Role is required' });
    }

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      messages: [{
        role: 'user',
        content: `Generate exactly 6 interview questions for a ${level || 'mid'}-level ${role} position.

Return ONLY a valid JSON array with no markdown:
[
  {
    "category": "Technical",
    "question": "...",
    "answer": "2-3 sentence answer guidance..."
  }
]

Include exactly:
- 3 Technical questions specific to the role
- 2 Behavioral questions (use STAR format guidance in answers)
- 1 System Design or Situational question

Make questions specific and realistic for ${level} level.`,
      }],
    });

    const raw = msg.content[0].text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(raw);
    res.json(parsed);
  } catch (err) {
    next(err);
  }
};
