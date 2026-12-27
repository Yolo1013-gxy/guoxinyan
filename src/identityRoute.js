export function readIdentityPage() {
  const match = window.location.hash.match(/^#identity(?:\/(\d+))?$/)
  return match ? Math.min(54, Math.max(1, Number(match[1] || 1))) : null
}
