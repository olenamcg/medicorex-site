// ─────────────────────────────────────────────────────────────────────────────
// All GROQ queries for Medicorex / MedCapitalGroup CMS
// Note: body/bio fields are converted to plain text with pt::text() so they
// match the string-typed TypeScript interfaces and .split('\n\n') rendering.
// ─────────────────────────────────────────────────────────────────────────────

// ── Cases ────────────────────────────────────────────────────────────────────

export const ALL_CASES_QUERY = `
  *[_type == "case"] | order(_createdAt desc) {
    slug, title, brand, status, region, projectType, medicalField,
    year, teaser, featured, tags, context, challenge, approach,
    deliverables, outcome, "relatedServices": relatedServices[]->slug.current
  }
`

export const FEATURED_CASES_QUERY = `
  *[_type == "case" && featured == true] | order(_createdAt desc)[0...4] {
    slug, title, brand, status, region, projectType, medicalField,
    year, teaser, featured, tags
  }
`

export const CASE_BY_SLUG_QUERY = `
  *[_type == "case" && slug.current == $slug][0] {
    slug, title, brand, status, region, projectType, medicalField,
    year, teaser, featured, tags, context, challenge, approach,
    deliverables, outcome, "relatedServices": relatedServices[]->slug.current
  }
`

// ── Blog posts ───────────────────────────────────────────────────────────────

export const ALL_BLOG_POSTS_QUERY = `
  *[_type == "blogPost"] | order(publishedAt desc) {
    slug, title, excerpt, category, tags, publishedAt,
    "body": pt::text(body),
    "coverImage": coverImage.asset->url
  }
`

export const LATEST_BLOG_POST_QUERY = `
  *[_type == "blogPost"] | order(publishedAt desc)[0] {
    slug, title, excerpt, category, tags, publishedAt,
    "body": pt::text(body)
  }
`

export const BLOG_POST_BY_SLUG_QUERY = `
  *[_type == "blogPost" && slug.current == $slug][0] {
    slug, title, excerpt, category, tags, publishedAt,
    "body": pt::text(body),
    "coverImage": coverImage.asset->url
  }
`

// ── Insights ─────────────────────────────────────────────────────────────────

export const ALL_INSIGHTS_QUERY = `
  *[_type == "insight"] | order(publishedAt desc) {
    slug, title, excerpt, category, tags, author, publishedAt,
    "body": pt::text(body)
  }
`

export const INSIGHT_BY_SLUG_QUERY = `
  *[_type == "insight" && slug.current == $slug][0] {
    slug, title, excerpt, category, tags, author, publishedAt,
    "body": pt::text(body)
  }
`

// ── Consultants ──────────────────────────────────────────────────────────────

export const ALL_CONSULTANTS_QUERY = `
  *[_type == "consultant"] | order(isFounder desc, _createdAt asc) {
    slug, name, role, isFounder, expertise,
    "linkedIn": linkedin,
    "photo": photo.asset->url,
    "bio": pt::text(bio),
    "selectedCases": selectedCases[]->{ "slug": slug.current, title }
  }
`

export const CONSULTANT_BY_SLUG_QUERY = `
  *[_type == "consultant" && slug.current == $slug][0] {
    slug, name, role, isFounder, expertise,
    "linkedIn": linkedin,
    "photo": photo.asset->url,
    "bio": pt::text(bio),
    "selectedCases": selectedCases[]->{ "slug": slug.current, title, brand, status, region, projectType, medicalField, year, teaser, tags }
  }
`

// ── Opportunities ─────────────────────────────────────────────────────────────

export const ALL_OPPORTUNITIES_QUERY = `
  *[_type == "opportunity"] | order(_createdAt desc) {
    "slug": slug.current, title, type, stage, country, medicalField, shortDesc, whatNeeded
  }
`

// ── Testimonials ──────────────────────────────────────────────────────────────

export const PUBLISHED_TESTIMONIALS_QUERY = `
  *[_type == "testimonial" && status == "published"] | order(date desc) {
    "slug": _id, quote, authorName, authorRole, company, sourceType, language, featured, date
  }
`

export const FEATURED_TESTIMONIALS_QUERY = `
  *[_type == "testimonial" && status == "published" && featured == true] | order(date desc)[0...3] {
    "slug": _id, quote, authorName, authorRole, company, sourceType, language, featured, date
  }
`

// ── Media mentions ────────────────────────────────────────────────────────────

export const ALL_MEDIA_MENTIONS_QUERY = `
  *[_type == "mediaMention"] | order(year desc) {
    "slug": _id, title, outlet, type, year, url, description,
    "previewImage": previewImage.asset->url
  }
`

// ── Partners ──────────────────────────────────────────────────────────────────

export const ALL_PARTNERS_QUERY = `
  *[_type == "partner"] | order(type asc, name asc) {
    name, type, description, url,
    "logo": logo.asset->url
  }
`

// ── Services ──────────────────────────────────────────────────────────────────
// Services are primarily driven by static seed content (full spec text);
// CMS is used for ordering, toggling visibility, and overriding content.

export const ALL_SERVICES_QUERY = `
  *[_type == "service" && !defined(parentService)] | order(_createdAt asc) {
    "slug": slug.current, title, track, area, tagline, heroText, ctaText,
    "subServices": subServices[]->{ "slug": slug.current, title, "description": pt::text(content) }
  }
`
