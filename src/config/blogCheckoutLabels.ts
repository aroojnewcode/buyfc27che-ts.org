export const blogCheckoutLabelBySlug: Record<string, string> = {
  script: 'Checkout FC 27 Pro',
  features: 'Checkout after comparing features',
  'buy-guide': 'Open checkout from buy guide',
  bones: 'Checkout with player profiles',
  'cheat-codes': 'Checkout live-server loader',
  'client-tips': 'Checkout for live ESP tier',
};

export function getBlogCheckoutLabel(slug: string): string {
  return blogCheckoutLabelBySlug[slug] ?? 'Get portal access via checkout';
}
