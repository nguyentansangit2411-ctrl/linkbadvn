import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Redis } from '@upstash/redis'
import { ratelimit } from '@/lib/ratelimit'
import { isAllowedAffiliateUrl } from '@/lib/security'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
)
const redis = Redis.fromEnv()

export async function GET(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? '127.0.0.1'
    const { success } = await ratelimit.limit(`click:${ip}`)
    if (!success) return new NextResponse('Too Many Requests', { status: 429 })
  } catch {
    console.warn('[ratelimit] Upstash unavailable, skipping')
  }

  const { searchParams } = new URL(request.url)
  const product_id = searchParams.get('pid')
  const platform   = searchParams.get('p')

  if (!product_id || !/^\d+$/.test(product_id)) {
    return NextResponse.json({ error: 'Invalid pid' }, { status: 400 })
  }
  if (!['shopee', 'tiktok'].includes(platform ?? '')) {
    return NextResponse.json({ error: 'Invalid platform' }, { status: 400 })
  }

  const { data: link } = await supabase
    .from('affiliate_links')
    .select('url')
    .eq('product_id', parseInt(product_id))
    .eq('platform', platform)
    .eq('is_active', true)
    .single()

  if (!link) {
    return NextResponse.json({ error: 'Link không tồn tại' }, { status: 404 })
  }

  if (!isAllowedAffiliateUrl(link.url)) {
    console.error('[security] Blocked redirect to disallowed URL:', link.url)
    return NextResponse.json({ error: 'Invalid redirect target' }, { status: 403 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
  const dedupKey = `dedup:${ip}:${product_id}:${platform}`

  try {
    const recent = await redis.get(dedupKey)
    if (!recent) {
      await redis.setex(dedupKey, 10, '1')
      supabase.from('click_logs').insert({
        product_id: parseInt(product_id),
        platform,
        user_agent: request.headers.get('user-agent'),
        referrer:   request.headers.get('referer'),
      }).then() // fire and forget
    }
  } catch {
    // Redis lỗi → vẫn redirect
  }

  return NextResponse.redirect(link.url, { status: 302 })
}
