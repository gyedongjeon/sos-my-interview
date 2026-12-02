import { expect, test } from 'vitest'
import { isAllowed } from '../src/permissions'

test('the page may use the webcam and microphone', () => {
  expect(isAllowed('media')).toBe(true)
})

test('the page may copy a link', () => {
  expect(isAllowed('clipboard-sanitized-write')).toBe(true)
})

test('the page may not read the clipboard or do anything else', () => {
  expect(isAllowed('clipboard-read')).toBe(false)
  expect(isAllowed('fullscreen')).toBe(false)
  expect(isAllowed('geolocation')).toBe(false)
})
