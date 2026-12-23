// Turns raw Supabase auth errors into actionable messages.
// "Invalid login credentials" is ambiguous (wrong password, no such account,
// or a Google-only account with no password) so we say all three.
export function friendlyAuthError(error) {
  const msg = (error?.message || '').toLowerCase()
  if (!msg) return { text: 'Something went wrong. Please try again.', hint: null }
  if (msg.includes('invalid login credentials')) {
    return {
      text: 'We could not log you in with that email and password.',
      hint: 'reset', // wrong password, or the account was created with Google
    }
  }
  if (msg.includes('email not confirmed')) {
    return { text: 'Please confirm your email first. Check your inbox (and spam) for the link.', hint: null }
  }
  if (msg.includes('failed to fetch') || msg.includes('network') || msg.includes('load failed')) {
    return {
      text: 'Cannot reach the server. It may be waking up after a long break. Wait a minute and try again.',
      hint: null,
    }
  }
  if (msg.includes('rate limit') || msg.includes('too many')) {
    return { text: 'Too many attempts. Wait a few minutes and try again.', hint: null }
  }
  return { text: error.message, hint: null }
}
