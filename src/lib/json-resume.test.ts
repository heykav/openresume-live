import { describe, expect, it } from 'vitest'
import { DEFAULT_RESUME } from './resume'
import { fromJsonResume, isJsonResume, toJsonResume } from './json-resume'

describe('JSON Resume', () => {
  it('round-trips the sample resume', () => {
    const exported = toJsonResume(DEFAULT_RESUME)
    expect(exported.basics?.name).toBe('Maya Chen')
    expect(exported.work?.[0]).toMatchObject({ position: 'Senior Product Designer', startDate: '2022' })
    expect(exported.work?.[0].endDate).toBeUndefined()
    expect(exported.work?.[1]).toMatchObject({ startDate: '2019', endDate: '2022' })
    expect(isJsonResume(exported)).toBe(true)
    const back = fromJsonResume(JSON.parse(JSON.stringify(exported)))
    expect(back.name).toBe(DEFAULT_RESUME.name)
    expect(back.website).toBe('mayachen.design')
    expect(back.experience[0].dates).toBe('2022 — now')
    expect(back.experience[1].details).toBe(DEFAULT_RESUME.experience[1].details)
    expect(back.skills).toEqual(DEFAULT_RESUME.skills)
  })

  it('does not mistake an OpenResume draft for JSON Resume', () => {
    expect(isJsonResume(DEFAULT_RESUME)).toBe(false)
    expect(isJsonResume(null)).toBe(false)
  })

  it('imports a typical third-party file', () => {
    const resume = fromJsonResume({
      basics: { name: 'Sam', location: { city: 'Leeds', countryCode: 'GB' }, profiles: [{ network: 'LinkedIn', url: 'https://linkedin.com/in/sam' }] },
      work: [{ name: 'Acme', position: 'Engineer', startDate: '2020-01', endDate: '2023-06', summary: 'Built things', highlights: ['Shipped X'] }],
      education: [{ institution: 'Uni', studyType: 'BSc', area: 'Physics' }],
      skills: [{ name: '', keywords: ['Go', 'SQL'] }],
    })
    expect(resume).toMatchObject({ name: 'Sam', location: 'Leeds, GB', linkedin: 'https://linkedin.com/in/sam', skills: ['Go', 'SQL'] })
    expect(resume.experience[0]).toMatchObject({ company: 'Acme', dates: '2020-01 — 2023-06', details: 'Built things\nShipped X' })
    expect(resume.education[0].degree).toBe('BSc, Physics')
  })
})
