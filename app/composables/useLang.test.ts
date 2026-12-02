import { describe, expect, it } from 'vitest'
import { detectLang } from './useLang'

describe('detectLang', () => {
  it('keeps a stored choice', () => expect(detectLang('en', ['fr-FR'])).toBe('en'))
  it('uses French for French browsers', () => expect(detectLang(null, ['fr-CA', 'en'])).toBe('fr'))
  it('falls back to English for anything else', () => expect(detectLang(null, ['en-US'])).toBe('en'))
  it('ignores garbage in storage', () => expect(detectLang('de', ['es'])).toBe('en'))
})
