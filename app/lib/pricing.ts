/**
 * Approved price lines. These are the only amounts the pricing page may state as real.
 * Minimum load from $100 is owner-confirmed.
 */
export const MINIMUM_LOAD_LABEL = 'Minimum load from $100'
export const FILL_LEVELS_LABEL = 'Fill levels from $100, final price confirmed on-site'

/**
 * TODO: pending pricing benchmark and owner approval.
 * Swap `range` for an approved string when the owner signs off.
 * Leave it null until then. Do not copy ranges from the pricing blog.
 */
export const FILL_LEVEL_PRICES: { id: string; label: string; range: string | null }[] = [
  { id: 'quarter', label: 'Quarter truck', range: null },
  { id: 'half', label: 'Half truck', range: null },
  { id: 'three-quarter', label: 'Three-quarter truck', range: null },
  { id: 'full', label: 'Full truck', range: null },
]

export const PRICING_RANGE_TODO = 'TODO: pending pricing benchmark and owner approval'
