const ALLOWED_REDIRECT_DOMAINS = [
  'shopee.vn',
  's.shopee.vn',
  'shope.ee',
  'tiktok.com',
  'vt.tiktok.com',
]

export function isAllowedAffiliateUrl(url: string): boolean {
  try {
    const { protocol, hostname } = new URL(url)
    if (protocol !== 'https:') return false
    return ALLOWED_REDIRECT_DOMAINS.some(d =>
      hostname === d || hostname.endsWith('.' + d)
    )
  } catch {
    return false
  }
}
