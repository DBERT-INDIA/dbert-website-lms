import type { CareerJobRoleKey } from '@/data/careersRoles';

export interface ParsedCvCrmResult {
  status: 'parsed' | 'fallback' | 'invalid_file' | 'unreadable_needs_text';
  code?: string;
  message?: string;
  model_used?: string;
  mime_type?: string;
  cv_text: string;
  fit_score: number;
  fit_rating: 'Strong Fit' | 'Moderate Fit' | 'Weak Fit' | 'Unscored';
  summary: string;
  strengths: string[];
  red_flags: string[];
  experience_months: number | null;
  companies: string[];
  roles: string[];
  skills: string[];
  languages: string[];
  education: string | null;
  achievements: string[];
}

export interface CvConversionContext {
  full_name: string;
  city: string;
  state: string;
  months_experience: number;
  regional_languages: string[];
  pitch_response?: string;
}

const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.png', '.jpg', '.jpeg', '.webp'];
const MAX_CV_BYTES = 5 * 1024 * 1024;

function resolveFlaskCvEndpoint(): string {
  if (process.env.INTERNAL_CV_PARSER_URL) {
    return process.env.INTERNAL_CV_PARSER_URL;
  }
  const base =
    process.env.LMS_INTERNAL_URL ||
    (process.env.NODE_ENV === 'production' ? 'http://127.0.0.1:5001' : 'https://lms.dbert.in');
  return `${base.replace(/\/$/, '')}/api/internal/cv-to-crm`;
}

function getInternalSecret(): string {
  return (
    process.env.INTERNAL_CV_SECRET ||
    process.env.INTERNAL_SYNC_SECRET ||
    'dbert-secure-sync-token-2026'
  );
}

export function validateClientCvFileMeta(file: File): string | null {
  if (!file || file.size === 0) {
    return 'Uploaded CV file is empty.';
  }
  if (file.size > MAX_CV_BYTES) {
    return 'CV file exceeds the 5 MB size limit.';
  }
  const lower = (file.name || '').toLowerCase();
  const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!hasAllowedExt) {
    return 'Unsupported file type. Upload PDF, DOCX, PNG, JPG, or WEBP (max 5 MB), or paste your resume text.';
  }
  return null;
}

function parseNodeGeminiKeys(): string[] {
  const keys: string[] = [];
  const seen = new Set<string>();
  const add = (raw?: string) => {
    const val = (raw || '').trim().replace(/^["'`]|["'`]$/g, '');
    if (val && val !== 'your_gemini_api_key' && !seen.has(val)) {
      seen.add(val);
      keys.push(val);
    }
  };
  for (const item of (process.env.GEMINI_API_KEYS || '').split(',')) {
    add(item);
  }
  add(process.env.GEMINI_API_KEY);
  for (let i = 1; i <= 20; i += 1) {
    add(process.env[`GEMINI_API_KEY_${i}`]);
  }
  return keys;
}

function buildDeterministicNodeFallback(
  text: string,
  jobRole: CareerJobRoleKey,
  context: CvConversionContext
): ParsedCvCrmResult {
  const lower = text.toLowerCase();
  const keywords =
    jobRole === 'INSTITUTE_PARTNERSHIP'
      ? ['b2b', 'partnership', 'franchise', 'institute', 'college', 'mou', 'lead', 'business development', 'proposal', 'outreach']
      : ['counselor', 'counsellor', 'telecalling', 'telecaller', 'upsell', 'edtech', 'admission', 'sales', 'outbound', 'crm', 'conversion'];

  const matchedSkills = keywords
    .filter((kw) => new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(lower))
    .map((kw) => kw.replace(/\b\w/g, (c) => c.toUpperCase()));

  const langsDetected = ['English', 'Hindi', 'Tamil', 'Telugu', 'Marathi', 'Bengali'].filter((l) =>
    lower.includes(l.toLowerCase())
  );
  for (const dl of context.regional_languages) {
    if (dl && !langsDetected.includes(dl)) langsDetected.push(dl);
  }

  let score = 38 + Math.min(25, context.months_experience * 3) + Math.min(20, matchedSkills.length * 4) + Math.min(10, context.regional_languages.length * 5);
  if (context.months_experience < 6) score = Math.min(score, 58);
  score = Math.max(25, Math.min(88, score));
  const rating: ParsedCvCrmResult['fit_rating'] =
    score >= 75 ? 'Strong Fit' : score >= 50 ? 'Moderate Fit' : 'Weak Fit';

  const redFlags: string[] = [
    'Processed via deterministic fallback (use Re-run AI Parse in CRM when Gemini keys are available).',
  ];
  if (context.months_experience < 6) {
    redFlags.unshift(`Declared ${context.months_experience} months experience (below 6-month minimum).`);
  }

  return {
    status: 'fallback',
    model_used: 'node_deterministic_fallback',
    mime_type: 'text/plain',
    cv_text: text.trim(),
    fit_score: score,
    fit_rating: rating,
    summary: `Fallback CRM extraction (${context.months_experience}m declared experience, ${matchedSkills.length} role keyword matches).`,
    strengths: matchedSkills.length > 0 ? [`Matches role keywords: ${matchedSkills.slice(0, 5).join(', ')}.`] : [],
    red_flags: redFlags,
    experience_months: context.months_experience,
    companies: [],
    roles: [],
    skills: matchedSkills.slice(0, 12),
    languages: langsDetected,
    education: null,
    achievements: [],
  };
}

async function tryDirectNodeGemini(
  jobRole: CareerJobRoleKey,
  context: CvConversionContext,
  file: File | null,
  pastedText: string
): Promise<ParsedCvCrmResult | null> {
  const keys = parseNodeGeminiKeys();
  if (keys.length === 0) return null;

  const isBinary = Boolean(file && file.size > 0);
  if (!isBinary && pastedText.trim().length < 50) return null;

  const roleDesc =
    jobRole === 'INSTITUTE_PARTNERSHIP'
      ? 'Part-Time WFH Institutional Lead Gen & Franchise Partnership Executive (223-City Expansion)'
      : 'Part-Time WFH EdTech Curriculum Telecalling Counselor';

  const parts: Record<string, unknown>[] = [
    {
      text: `Convert this candidate CV into clean plain text and structured CRM JSON for DBERT role "${roleDesc}". Declared experience: ${context.months_experience} months. Languages: ${context.regional_languages.join(', ')}. Cap fit_score at 62 if relevant experience < 6 months. Return ONLY JSON with keys: cv_text, fit_score (0-100), fit_rating ("Strong Fit"|"Moderate Fit"|"Weak Fit"), summary, strengths (string[]), red_flags (string[]), experience_months (int), companies (string[]), roles (string[]), skills (string[]), languages (string[]), education (string|null), achievements (string[]).${
        !isBinary ? `\n\nCV TEXT:\n${pastedText.slice(0, 14000)}` : ''
      }`,
    },
  ];

  let mimeType = 'text/plain';
  if (file && file.size > 0) {
    const ab = await file.arrayBuffer();
    const b64 = Buffer.from(ab).toString('base64');
    mimeType = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/png');
    if (mimeType === 'application/pdf' || mimeType.startsWith('image/')) {
      parts.push({ inlineData: { mimeType, data: b64 } });
    } else {
      return null; // DOCX parsing handled cleanly in Python service
    }
  }

  for (const key of keys) {
    for (const model of ['gemini-2.5-flash', 'gemini-2.0-flash']) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts }],
              generationConfig: { temperature: 0.2, maxOutputTokens: 4096, responseMimeType: 'application/json' },
            }),
            signal: AbortSignal.timeout(14000),
          }
        );
        if (!res.ok) continue;
        const json = await res.json();
        const raw = json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || '').join('') || '';
        const cleaned = raw.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
        const parsed = JSON.parse(cleaned);
        if (parsed && typeof parsed.cv_text === 'string' && parsed.cv_text.trim().length >= 50) {
          let fitScore = Math.max(0, Math.min(100, Math.round(Number(parsed.fit_score || 50))));
          if (context.months_experience < 6 && fitScore > 62) fitScore = 62;
          const fitRating: ParsedCvCrmResult['fit_rating'] =
            fitScore >= 75 ? 'Strong Fit' : fitScore >= 50 ? 'Moderate Fit' : 'Weak Fit';
          return {
            status: 'parsed',
            model_used: model,
            mime_type: mimeType,
            cv_text: parsed.cv_text.trim(),
            fit_score: fitScore,
            fit_rating: fitRating,
            summary: String(parsed.summary || '').trim(),
            strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String) : [],
            red_flags: Array.isArray(parsed.red_flags) ? parsed.red_flags.map(String) : [],
            experience_months: Number.isFinite(Number(parsed.experience_months))
              ? Number(parsed.experience_months)
              : context.months_experience,
            companies: Array.isArray(parsed.companies) ? parsed.companies.map(String) : [],
            roles: Array.isArray(parsed.roles) ? parsed.roles.map(String) : [],
            skills: Array.isArray(parsed.skills) ? parsed.skills.map(String) : [],
            languages: Array.isArray(parsed.languages) ? parsed.languages.map(String) : [],
            education: parsed.education ? String(parsed.education) : null,
            achievements: Array.isArray(parsed.achievements) ? parsed.achievements.map(String) : [],
          };
        }
      } catch {
        continue;
      }
    }
  }
  return null;
}

export async function convertCvToCrm(params: {
  jobRole: CareerJobRoleKey;
  context: CvConversionContext;
  file?: File | null;
  pastedText?: string;
}): Promise<ParsedCvCrmResult> {
  const { jobRole, context, file = null, pastedText = '' } = params;

  if (file) {
    const metaErr = validateClientCvFileMeta(file);
    if (metaErr) {
      return {
        status: 'invalid_file',
        message: metaErr,
        cv_text: '',
        fit_score: 0,
        fit_rating: 'Unscored',
        summary: '',
        strengths: [],
        red_flags: [],
        experience_months: null,
        companies: [],
        roles: [],
        skills: [],
        languages: [],
        education: null,
        achievements: [],
      };
    }
  }

  // 1. Primary path: Internal Flask Gemini Key Pool service (handles PDF/DOCX/Image + full GEMINI_API_KEYS rotation)
  const endpoint = resolveFlaskCvEndpoint();
  try {
    const form = new FormData();
    form.append('job_role', jobRole);
    form.append('context_json', JSON.stringify(context));
    if (pastedText.trim()) {
      form.append('cv_text', pastedText.trim());
    }
    if (file && file.size > 0) {
      form.append('file', file, file.name);
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'X-DBERT-Internal-Secret': getInternalSecret(),
      },
      body: form,
      signal: AbortSignal.timeout(25000),
    });

    const data = await res.json().catch(() => null);
    if (data && (data.status === 'parsed' || data.status === 'fallback' || data.status === 'invalid_file' || data.status === 'unreadable_needs_text')) {
      return data as ParsedCvCrmResult;
    }
  } catch (err) {
    console.warn('[cvParser] Flask internal pool unreachable, checking Node fallback:', err);
  }

  // 2. Fallback path: Direct Node Gemini key pool (if GEMINI_API_KEYS configured in apps/website)
  const nodeGemini = await tryDirectNodeGemini(jobRole, context, file, pastedText);
  if (nodeGemini) {
    return nodeGemini;
  }

  // 3. Deterministic text fallback when pastedText is available
  if (pastedText.trim().length >= 50) {
    return buildDeterministicNodeFallback(pastedText, jobRole, context);
  }

  return {
    status: 'unreadable_needs_text',
    code: 'SCANNED_QUOTA_FALLBACK',
    message:
      'Our AI document converter is temporarily busy or unreachable for binary files. Please paste your resume text below so your application submits immediately.',
    cv_text: '',
    fit_score: 0,
    fit_rating: 'Unscored',
    summary: '',
    strengths: [],
    red_flags: [],
    experience_months: null,
    companies: [],
    roles: [],
    skills: [],
    languages: [],
    education: null,
    achievements: [],
  };
}
