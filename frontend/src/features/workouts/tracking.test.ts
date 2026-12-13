import { expect, it } from 'vitest'
import { formatDuration } from './tracking'

it('formats workout durations with hours once they pass an hour', () => {
  expect(formatDuration(0)).toBe('0:00')
  expect(formatDuration(65)).toBe('1:05')
  expect(formatDuration(3599)).toBe('59:59')
  expect(formatDuration(3600)).toBe('1:00:00')
  expect(formatDuration(7503)).toBe('2:05:03')
})
