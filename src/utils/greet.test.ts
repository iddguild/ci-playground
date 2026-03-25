import { describe, it, expect } from 'vitest'
import { greet } from './greet'

describe('greet', () => {
  it('returns greeting with name', () => {
    expect(greet('World')).toBe('Hello, World!')
  })

  it('handles empty string', () => {
    expect(greet('')).toBe('Hello, !')
  })
})
