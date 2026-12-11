import type { Resume } from './resume'
import type { ResumeScoreSection } from './resume-score'

/**
 * Plain-text readability checks. These are common-sense rules for resumes that
 * are read by software as well as people. They are not a simulation of any
 * specific applicant tracking system.
 */
export interface AtsCheck {
  id: string
  label: string
  passed: boolean
  tip: string
  section: ResumeScoreSection
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const YEAR = /\b(19|20)\d{2}\b/
const DECORATIVE = /[☀-➿\u{1F300}-\u{1FAFF}★☆✓✔✗✘•●◆◇■□▪▶►]/u
const FIRST_PERSON = /^(i|my|me)\b/i

export function runAtsChecks(resume: Resume): AtsCheck[] {
  const experience = resume.experience.filter((entry) => entry.role || entry.company || entry.details)
  const bullets = experience.flatMap((entry) => entry.details.split('\n').map((line) => line.trim()).filter(Boolean))
  const allText = [resume.name, resume.title, resume.about, ...bullets, ...resume.skills].join('\n')

  return [
    { id: 'email', section: 'profile', label: 'Valid email address', passed: EMAIL.test(resume.email.trim()), tip: 'Add an email in the form name@example.com so software can find how to contact you.' },
    { id: 'title', section: 'profile', label: 'Job title under your name', passed: resume.title.trim().length > 0, tip: 'A clear title (for example "Data analyst") helps matching against job titles.' },
    { id: 'roles', section: 'experience', label: 'Every role has a title and employer', passed: experience.length > 0 && experience.every((entry) => entry.role.trim() && entry.company.trim()), tip: 'Fill in both the position and the company for each role.' },
    { id: 'dates', section: 'experience', label: 'Every role has dates with a year', passed: experience.length > 0 && experience.every((entry) => YEAR.test(entry.dates)), tip: 'Use dates such as "2021 — 2024" or "Mar 2022 — now" so the timeline can be read.' },
    { id: 'bullet-length', section: 'experience', label: 'Bullets are short (under 220 characters)', passed: bullets.every((line) => line.length <= 220), tip: 'Split long bullets. One idea per line is easier to scan.' },
    { id: 'first-person', section: 'experience', label: 'Bullets start with an action, not "I"', passed: bullets.every((line) => !FIRST_PERSON.test(line)), tip: 'Start bullets with a verb, such as "Led", "Built", or "Reduced".' },
    { id: 'symbols', section: 'experience', label: 'No decorative symbols or emoji', passed: !DECORATIVE.test(allText), tip: 'Remove stars, check marks, and emoji. They can turn into garbled characters when text is extracted.' },
    { id: 'skills', section: 'skills', label: 'At least five skills listed', passed: resume.skills.filter((skill) => skill.trim()).length >= 5, tip: 'List the tools and skills you would expect to see in job ads for your role.' },
  ]
}
