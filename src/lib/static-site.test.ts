import { describe, expect, it } from 'vitest'
import { DEFAULT_RESUME } from './resume'
import { TEMPLATES, renderStaticSite } from './static-site'

describe('static site export', () => {
  it.each(TEMPLATES.map((t) => t.id))('renders a complete page for %s', (id) => {
    const html = renderStaticSite(DEFAULT_RESUME, id)
    expect(html.startsWith('<!doctype html>')).toBe(true)
    expect(html).toContain('<title>Maya Chen — Product designer</title>')
    expect(html).toContain('Senior Product Designer')
    expect(html).not.toMatch(/<script/i)
  })

  it('escapes user text and drops unsafe links', () => {
    const html = renderStaticSite({ ...DEFAULT_RESUME, name: '<script>alert(1)</script>', website: 'javascript:alert(1)', linkedin: 'javascript:x' }, 'classic')
    expect(html).not.toContain('<script>alert')
    expect(html).toContain('&lt;script&gt;')
    expect(html).not.toContain('href="javascript')
  })
})
