import taxonomy from './taxonomy.json'

/** Allowed post tags (frontmatter value → label on the site). Source of truth: lib/taxonomy.json. */
export const TAG_LABELS: Record<string, string> = taxonomy.tags

export function tagLabel(tag: string): string {
  return TAG_LABELS[tag] ?? tag
}
