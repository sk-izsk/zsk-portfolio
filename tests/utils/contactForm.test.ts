import { findContactErrors } from '@utils/contactForm'
import { describe, expect, it } from 'vitest'

const message = { name: 'Élise', email: 'elise@example.com', message: 'Bonjour', website: '' }

describe('findContactErrors', () => {
  it('accepts a complete message', () => {
    expect(findContactErrors(message)).toEqual({})
  })

  it.each([
    ['name', ''],
    ['name', '\u200B'],
    ['email', ''],
    ['email', 'elise@example'],
    ['email', 'a@b.co, c@d.co'],
    ['message', '...'],
  ])('refuses %s: %j', (field, value) => {
    expect(findContactErrors({ ...message, [field]: value })).toEqual({ [field]: field })
  })
})
