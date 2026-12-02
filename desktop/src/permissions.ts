// Recording answers with the webcam and microphone, and copying the link to recommend the app.
const ALLOWED = ['media', 'clipboard-sanitized-write']

export function isAllowed(permission: string): boolean {
  return ALLOWED.includes(permission)
}
