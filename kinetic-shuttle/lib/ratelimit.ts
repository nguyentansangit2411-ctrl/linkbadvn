import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

export const ratelimit = new Ratelimit({
  redis:     Redis.fromEnv(),
  limiter:   Ratelimit.slidingWindow(20, '1 m'), // 20 req/phút/IP
  analytics: false,  // tắt để tiết kiệm 10k quota/ngày
})

export async function checkRateLimit(ip: string): Promise<boolean> {
  try {
    const { success } = await ratelimit.limit(ip)
    return success
  } catch {
    console.warn('[ratelimit] Upstash unavailable, skipping rate limit')
    return true
  }
}
