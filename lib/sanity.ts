import { createClient, type QueryParams } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'demo'
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET    || 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01'

// True when no real project ID has been configured — site falls back to seed content
export const isDemoMode =
  !projectId || projectId === 'demo' || projectId === 'your_project_id'

export const client = createClient({
  projectId: isDemoMode ? 'placeholder' : projectId,
  dataset,
  apiVersion,
  useCdn: !isDemoMode,
  perspective: 'published',
})

// Re-export for convenience
const builder = imageUrlBuilder(client)
export function urlFor(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source)
}

/**
 * Typed GROQ fetch. Returns null in demo mode (caller should fall back to seed content).
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags,
}: {
  query: string
  params?: QueryParams
  tags?: string[]
}): Promise<T | null> {
  if (isDemoMode) return null

  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: 60, tags },
    })
  } catch (err) {
    console.error('[Sanity fetch error]', err)
    return null
  }
}
