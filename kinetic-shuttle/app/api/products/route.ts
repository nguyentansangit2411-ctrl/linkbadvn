import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import { ratelimit } from '@/lib/ratelimit'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
)

export async function GET(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? '127.0.0.1'
    const { success } = await ratelimit.limit(ip)
    if (!success) return new NextResponse('Too Many Requests', { status: 429 })
  } catch {
    console.warn('[ratelimit] Upstash unavailable, skipping rate limit')
  }

  const { searchParams } = new URL(request.url)
  const category    = searchParams.get('category')
  const subcategory = searchParams.get('subcategory')
  const platform    = searchParams.get('platform')
  const sort        = searchParams.get('sort') || 'newest'
  const search      = searchParams.get('search')
  const featured    = searchParams.get('featured')

  const validPlatforms = ['shopee', 'tiktok', '']
  const validSorts     = ['newest', 'name_asc', 'brand']
  if (platform && !validPlatforms.includes(platform)) {
    return NextResponse.json({ error: 'Invalid platform' }, { status: 400 })
  }
  if (!validSorts.includes(sort)) {
    return NextResponse.json({ error: 'Invalid sort' }, { status: 400 })
  }

  if (search && search.length > 100) {
    return NextResponse.json({ error: 'Search too long' }, { status: 400 })
  }

  let query = supabase.from('products_with_links').select('*')

  if (category)    query = query.eq('category_slug', category)
  if (subcategory) query = query.eq('subcategory_slug', subcategory)
  if (featured)    query = query.eq('is_featured', true)
  if (search)      query = query.ilike('name', `%${search}%`)
  if (platform === 'shopee') query = query.not('shopee_url', 'is', null)
  if (platform === 'tiktok') query = query.not('tiktok_url', 'is', null)

  switch (sort) {
    case 'name_asc': query = query.order('name',        { ascending: true }); break
    case 'brand':    query = query.order('brand',       { ascending: true }); break
    default:         query = query
                       .order('is_featured', { ascending: false })
                       .order('sort_order',  { ascending: true })
                       .order('created_at',  { ascending: false })
  }

  try {
    const { data, error } = await query
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    const res = NextResponse.json({ products: data, total: data?.length ?? 0 })
    res.headers.set('Cache-Control', 's-maxage=300, stale-while-revalidate=600')
    return res
  } catch (err: any) {
    console.error('Supabase query error:', err)
    return NextResponse.json({ error: 'Lỗi kết nối CSDL, vui lòng kiểm tra Supabase URL trong .env.local', details: err.message }, { status: 500 })
  }
}
