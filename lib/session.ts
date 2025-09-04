import { safeCookieValue } from './utils'

export function setClientSession(maxAgeSeconds?: number) {
  const ttl = Number(process.env.NEXT_PUBLIC_SESSION_TTL_SECONDS || maxAgeSeconds || 172800)
  const now = Math.floor(Date.now() / 1000)
  const exp = now + (Number.isFinite(ttl) && ttl > 0 ? ttl : 86400)

  // Simple non-HTTPOnly cookies purely for frontend middleware gating
  // Use safe encoding for cookie values
  const authValue = safeCookieValue('true')
  const expValue = safeCookieValue(exp.toString())
  
  document.cookie = `ziyara_auth=${authValue}; path=/; max-age=${exp - now}; SameSite=Lax`
  document.cookie = `ziyara_auth_exp=${expValue}; path=/; max-age=${exp - now}; SameSite=Lax`
}

export function clearClientSession() {
  document.cookie = 'ziyara_auth=; path=/; max-age=0; SameSite=Lax'
  document.cookie = 'ziyara_auth_exp=; path=/; max-age=0; SameSite=Lax'
}
