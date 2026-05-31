import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
)

export async function GET() {
  try {
    const { data: categories, error } = await supabase
      .from('categories')
      .select('*, subcategories(*)')
      .order('sort_order')

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    const res = NextResponse.json({ categories: categories ?? [] })
    res.headers.set('Cache-Control', 's-maxage=3600')
    return res
  } catch (err: any) {
    console.error('Supabase query error:', err)
    return NextResponse.json({ error: 'Lỗi kết nối CSDL, vui lòng kiểm tra Supabase URL', details: err.message }, { status: 500 })
  }
}
