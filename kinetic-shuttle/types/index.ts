export type Category = {
  id:            number
  slug:          string
  name:          string
  icon:          string
  sort_order:    number
  subcategories: Subcategory[]
}

export type Subcategory = {
  id:          number
  category_id: number
  slug:        string
  name:        string
  sort_order:  number
}

export type Product = {
  id:               number
  slug:             string
  name:             string
  image_url:        string | null
  brand:            string | null
  description:      string | null
  is_featured:      boolean
  category_id:      number
  category_slug:    string
  category_name:    string
  category_icon:    string
  subcategory_id:   number | null
  subcategory_slug: string | null
  subcategory_name: string | null
  shopee_url:       string | null
  shopee_status:    'ok' | 'dead' | 'unknown' | null
  tiktok_url:       string | null
  tiktok_status:    'ok' | 'dead' | 'unknown' | null
  platform_count:   number
}

export type FilterState = {
  category:    string
  subcategory: string
  platform:    string
  sort:        string
  search:      string
}
