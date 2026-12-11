import type { Resume } from './resume'
import { safeLinkedInUrl } from './resume-score'

export type TemplateId = 'classic' | 'modern' | 'minimal' | 'serif' | 'compact' | 'executive'

export const TEMPLATES: { id: TemplateId; label: string; description: string }[] = [
  { id: 'classic', label: 'Classic', description: 'Dark sheet with gold accents' },
  { id: 'modern', label: 'Modern', description: 'Light page with a blue sidebar rule' },
  { id: 'minimal', label: 'Minimal', description: 'Black on white, no colour' },
  { id: 'serif', label: 'Serif', description: 'Warm paper with a book typeface' },
  { id: 'compact', label: 'Compact', description: 'Tighter spacing to fit more on one page' },
  { id: 'executive', label: 'Executive', description: 'Navy and slate with generous spacing' },
]

export const TEMPLATE_STORAGE_KEY = 'openresume-live:template:v1'

export function isTemplateId(value: unknown): value is TemplateId {
  return TEMPLATES.some((template) => template.id === value)
}

export function readTemplate(storage?: Storage): TemplateId {
  try {
    const value = (storage ?? window.localStorage).getItem(TEMPLATE_STORAGE_KEY)
    return isTemplateId(value) ? value : 'classic'
  } catch {
    return 'classic'
  }
}

export function saveTemplate(template: TemplateId, storage?: Storage): void {
  try {
    ;(storage ?? window.localStorage).setItem(TEMPLATE_STORAGE_KEY, template)
  } catch {
    // Storage is optional for the template choice.
  }
}

const palettes: Record<TemplateId, { bg: string; page: string; ink: string; muted: string; accent: string; rule: string; font: string }> = {
  classic: { bg: '#15181a', page: '#1d2124', ink: '#f0f1ed', muted: '#c4cbcc', accent: '#d8b45a', rule: '#43494d', font: 'system-ui, -apple-system, "Segoe UI", sans-serif' },
  modern: { bg: '#eef1f6', page: '#ffffff', ink: '#14213d', muted: '#4a5568', accent: '#2457c5', rule: '#d8dee9', font: 'system-ui, -apple-system, "Segoe UI", sans-serif' },
  minimal: { bg: '#ffffff', page: '#ffffff', ink: '#111111', muted: '#444444', accent: '#111111', rule: '#cccccc', font: '"Helvetica Neue", Arial, sans-serif' },
  compact: { bg: '#f4f4f2', page: '#ffffff', ink: '#1f2328', muted: '#57606a', accent: '#0f766e', rule: '#d0d7de', font: 'system-ui, -apple-system, "Segoe UI", sans-serif' },
  executive: { bg: '#e7ebf0', page: '#ffffff', ink: '#0b1f3a', muted: '#475569', accent: '#1e3a5f', rule: '#cbd5e1', font: 'Georgia, "Times New Roman", serif' },
  serif: { bg: '#efe9df', page: '#fbf8f2', ink: '#2b2420', muted: '#5c5149', accent: '#8a3b23', rule: '#dccfbf', font: 'Georgia, "Times New Roman", serif' },
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] as string)
}

function safeWebsite(value: string): string | null {
  const trimmed = value.trim()
  if (!trimmed) return null
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
  } catch {
    return null
  }
}

/**
 * Builds a single self-contained HTML page (no scripts, no external requests)
 * that can be uploaded to any static host. All user text is escaped.
 */
export function renderStaticSite(resume: Resume, template: TemplateId): string {
  const p = palettes[template]
  const e = escapeHtml
  const experience = resume.experience.filter((entry) => entry.role || entry.company || entry.details)
  const education = resume.education.filter((entry) => entry.school || entry.degree)
  const linkedin = safeLinkedInUrl(resume.linkedin)
  const website = safeWebsite(resume.website)
  const email = resume.email.trim()
  const contact = [
    email ? `<a href="mailto:${e(email)}">${e(email)}</a>` : '',
    resume.location ? `<span>${e(resume.location)}</span>` : '',
    website ? `<a href="${e(website)}" rel="noopener">${e(resume.website.trim())}</a>` : '',
    linkedin ? `<a href="${e(linkedin)}" rel="noopener">LinkedIn</a>` : '',
  ].filter(Boolean).join('\n        ')

  const section = (title: string, body: string) => `<section><h2>${title}</h2>${body}</section>`
  const parts = [
    resume.about ? section('Profile', `<p>${e(resume.about)}</p>`) : '',
    experience.length ? section('Experience', experience.map((entry) => {
      const lines = entry.details.split('\n').map((line) => line.trim()).filter(Boolean)
      return `<article><div class="top"><h3>${e(entry.role || entry.company)}</h3><span>${e(entry.dates)}</span></div><p class="sub">${e([entry.company, entry.location].filter(Boolean).join(' · '))}</p>${lines.length ? `<ul>${lines.map((line) => `<li>${e(line)}</li>`).join('')}</ul>` : ''}</article>`
    }).join('')) : '',
    education.length ? section('Education', education.map((entry) => `<article><div class="top"><h3>${e(entry.school)}</h3><span>${e(entry.dates)}</span></div><p class="sub">${e(entry.degree)}</p></article>`).join('')) : '',
    resume.skills.length ? section('Skills', `<ul class="skills">${resume.skills.map((skill) => `<li>${e(skill)}</li>`).join('')}</ul>`) : '',
  ].filter(Boolean).join('\n      ')

  const name = resume.name.trim() || 'Resume'
  const description = resume.title.trim() || resume.about.trim().slice(0, 150)
  const headerRule = template === 'modern' ? `border-left:4px solid ${p.accent};padding-left:20px;` : `border-bottom:2px solid ${p.accent};padding-bottom:20px;`

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:">
  <meta name="generator" content="OpenResume Live">
  <title>${e(name)}${resume.title.trim() ? ` — ${e(resume.title.trim())}` : ''}</title>
  <meta name="description" content="${e(description)}">
  <style>
    *{box-sizing:border-box}
    body{margin:0;background:${p.bg};color:${p.ink};font:16px/1.6 ${p.font}}
    main{max-width:780px;margin:40px auto;padding:48px 56px;background:${p.page}}
    header{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;${headerRule}}
    h1{margin:0;font-size:2.2rem;line-height:1.1;letter-spacing:-.02em}
    .title{margin:6px 0 0;color:${p.muted};font-size:1.1rem}
    .contact{display:grid;gap:2px;font-size:.9rem;color:${p.muted};text-align:right}
    a{color:${p.accent}}
    section{margin-top:28px}
    h2{margin:0 0 10px;padding-bottom:4px;border-bottom:1px solid ${p.rule};color:${p.accent};font-size:.8rem;letter-spacing:.08em;text-transform:uppercase}
    article{margin-top:14px}
    .top{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
    h3{margin:0;font-size:1rem}
    .top span,.sub{color:${p.muted};font-size:.88rem}
    .sub{margin:2px 0 0}
    p{margin:0}
    ul{margin:8px 0 0;padding-left:20px}
    .skills{display:flex;flex-wrap:wrap;gap:6px 14px;padding:0;list-style:none}
    footer{margin-top:40px;color:${p.muted};font-size:.75rem}
    ${template === 'compact' ? 'body{font-size:14px;line-height:1.45}main{padding:32px 40px}section{margin-top:18px}article{margin-top:8px}' : ''}
    ${template === 'executive' ? 'main{padding:64px 72px}h1{font-size:2.6rem}section{margin-top:36px}h2{letter-spacing:.14em}' : ''}
    a:focus-visible{outline:2px solid currentColor;outline-offset:2px}
    @media (max-width:640px){main{margin:0;padding:28px 22px}.contact{text-align:left}}
    @media print{body{background:#fff}main{margin:0;padding:0;max-width:none}footer{display:none}}
  </style>
</head>
<body>
  <main>
    <header>
      <div><h1>${e(name)}</h1>${resume.title.trim() ? `<p class="title">${e(resume.title.trim())}</p>` : ''}</div>
      <div class="contact">
        ${contact}
      </div>
    </header>
      ${parts}
    <footer>Made with OpenResume Live.</footer>
  </main>
</body>
</html>
`
}
