import { describe, expect, it } from 'vitest'
import { DEFAULT_RESUME } from './resume'
import { runAtsChecks } from './ats-checks'

describe('plain-text checks', () => {
  it('passes the sample resume', () => {
    expect(runAtsChecks(DEFAULT_RESUME).filter((check) => !check.passed).map((check) => check.id)).toEqual([])
  })

  it('flags common problems', () => {
    const failed = runAtsChecks({
      ...DEFAULT_RESUME,
      email: 'not-an-email',
      title: '',
      skills: ['One'],
      experience: [{ id: 'x', role: '', company: 'Acme', dates: 'recently', location: '', details: 'I did things ★\n' + 'a'.repeat(240) }],
    }).filter((check) => !check.passed).map((check) => check.id)
    expect(failed).toEqual(['email', 'title', 'roles', 'dates', 'bullet-length', 'first-person', 'symbols', 'skills'])
  })
})
