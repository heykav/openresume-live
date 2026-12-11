import type { Resume } from './resume'

/**
 * Conversion between the OpenResume draft and the JSON Resume schema
 * (https://jsonresume.org/schema, MIT licensed). Only fields OpenResume can
 * show are mapped; anything else in an imported file is ignored.
 */

export interface JsonResume {
  $schema?: string
  basics?: {
    name?: string
    label?: string
    email?: string
    url?: string
    summary?: string
    location?: { city?: string; region?: string; countryCode?: string; address?: string }
    profiles?: { network?: string; username?: string; url?: string }[]
  }
  work?: { name?: string; position?: string; location?: string; startDate?: string; endDate?: string; summary?: string; highlights?: string[] }[]
  education?: { institution?: string; area?: string; studyType?: string; startDate?: string; endDate?: string }[]
  skills?: { name?: string; keywords?: string[] }[]
  meta?: Record<string, unknown>
}

export const JSON_RESUME_SCHEMA_URL = 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const str = (value: unknown): string => (typeof value === 'string' ? value.trim() : '')
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : [])

/** True when the parsed value looks like a JSON Resume document rather than an OpenResume draft. */
export function isJsonResume(value: unknown): boolean {
  if (!isRecord(value)) return false
  if ('experience' in value && 'skills' in value && 'name' in value) return false
  return isRecord(value.basics) || Array.isArray(value.work)
}

/** Split "2019 — 2022" / "2022 - now" into start and end parts. */
function splitDates(dates: string): { startDate?: string; endDate?: string } {
  const parts = dates.split(/\s*(?:—|–|-|to)\s*/i).map((part) => part.trim()).filter(Boolean)
  if (parts.length === 0) return {}
  const end = parts[1]
  const isOpen = !end || /^(now|present|current)$/i.test(end)
  return { startDate: parts[0], ...(isOpen ? {} : { endDate: end }) }
}

function joinDates(start: string, end: string): string {
  if (!start && !end) return ''
  if (!end) return `${start} — now`
  return start ? `${start} — ${end}` : end
}

export function toJsonResume(resume: Resume): JsonResume {
  const profiles = resume.linkedin.trim() ? [{ network: 'LinkedIn', url: resume.linkedin.trim() }] : []
  const website = resume.website.trim()
  return {
    $schema: JSON_RESUME_SCHEMA_URL,
    basics: {
      name: resume.name,
      label: resume.title,
      email: resume.email,
      url: website && !/^https?:\/\//i.test(website) ? `https://${website}` : website,
      summary: resume.about,
      location: { address: resume.location },
      profiles,
    },
    work: resume.experience.map((entry) => ({
      name: entry.company,
      position: entry.role,
      location: entry.location,
      ...splitDates(entry.dates),
      highlights: entry.details.split('\n').map((line) => line.trim()).filter(Boolean),
    })),
    education: resume.education.map((entry) => ({ institution: entry.school, studyType: entry.degree, ...splitDates(entry.dates) })),
    skills: resume.skills.map((name) => ({ name })),
    meta: { generator: 'OpenResume Live' },
  }
}

export function fromJsonResume(value: unknown): Resume {
  if (!isRecord(value)) throw new Error('The selected file is not a JSON Resume document.')
  const basics = isRecord(value.basics) ? value.basics : {}
  const location = isRecord(basics.location) ? basics.location : {}
  const profiles = list(basics.profiles).filter(isRecord)
  const linkedin = profiles.find((profile) => /linkedin/i.test(str(profile.network)) || /linkedin\.com/i.test(str(profile.url)))
  const place = str(location.address) || [str(location.city), str(location.region), str(location.countryCode)].filter(Boolean).join(', ')

  let counter = 0
  const id = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${counter++}`

  const skills = list(value.skills).filter(isRecord).flatMap((skill) => {
    const name = str(skill.name)
    const keywords = list(skill.keywords).map(str).filter(Boolean)
    return name ? [name] : keywords
  })

  return {
    name: str(basics.name),
    title: str(basics.label),
    location: place,
    email: str(basics.email),
    website: str(basics.url).replace(/^https?:\/\//i, '').replace(/\/$/, ''),
    linkedin: linkedin ? str(linkedin.url) : '',
    about: str(basics.summary),
    experience: list(value.work).filter(isRecord).map((work) => ({
      id: id('experience'),
      role: str(work.position),
      company: str(work.name) || str(work.company),
      dates: joinDates(str(work.startDate), str(work.endDate)),
      location: str(work.location),
      details: [str(work.summary), ...list(work.highlights).map(str)].filter(Boolean).join('\n'),
    })),
    education: list(value.education).filter(isRecord).map((entry) => ({
      id: id('education'),
      school: str(entry.institution),
      degree: [str(entry.studyType), str(entry.area)].filter(Boolean).join(', '),
      dates: joinDates(str(entry.startDate), str(entry.endDate)),
    })),
    skills,
  }
}
