/**
 * Data-fetching layer for Medicorex / MedCapitalGroup.
 * Falls back to static seed content when Sanity returns empty results.
 */

import { sanityFetch } from './sanity'
import {
  ALL_CASES_QUERY, FEATURED_CASES_QUERY, CASE_BY_SLUG_QUERY,
  ALL_BLOG_POSTS_QUERY, LATEST_BLOG_POST_QUERY, BLOG_POST_BY_SLUG_QUERY,
  ALL_INSIGHTS_QUERY, INSIGHT_BY_SLUG_QUERY,
  ALL_CONSULTANTS_QUERY, CONSULTANT_BY_SLUG_QUERY,
  ALL_OPPORTUNITIES_QUERY,
  PUBLISHED_TESTIMONIALS_QUERY, FEATURED_TESTIMONIALS_QUERY,
  ALL_MEDIA_MENTIONS_QUERY, ALL_PARTNERS_QUERY,
} from './queries'

import { cases as seedCases }                 from '@/content/cases'
import { blogPosts as seedBlogPosts }         from '@/content/blog'
import { insights as seedInsights }           from '@/content/insights'
import { consultants as seedConsultants }     from '@/content/consultants'
import { opportunities as seedOpportunities } from '@/content/opportunities'
import { testimonials as seedTestimonials }   from '@/content/testimonials'
import { mediaMentions as seedMedia }         from '@/content/media'
import { partners as seedPartners }           from '@/content/partners'

import type { Case }         from '@/content/cases'
import type { BlogPost }     from '@/content/blog'
import type { Insight }      from '@/content/insights'
import type { Consultant }   from '@/content/consultants'
import type { Opportunity }  from '@/content/opportunities'
import type { Testimonial }  from '@/content/testimonials'
import type { MediaMention } from '@/content/media'
import type { Partner }      from '@/content/partners'

function slugString(s: unknown): string {
  if (!s) return ''
  if (typeof s === 'string') return s
  if (typeof s === 'object' && 'current' in (s as object)) return (s as { current: string }).current
  return ''
}

// ── Cases ─────────────────────────────────────────────────────────────────────

export async function getAllCases(): Promise<Case[]> {
  const data = await sanityFetch<Case[]>({ query: ALL_CASES_QUERY, tags: ['case'] })
  if (data?.length) return data.map(normCase)
  return seedCases
}

export async function getFeaturedCases(): Promise<Case[]> {
  const data = await sanityFetch<Case[]>({ query: FEATURED_CASES_QUERY, tags: ['case'] })
  if (data?.length) return data.map(normCase)
  return seedCases.filter((c) => c.featured)
}

export async function getCaseBySlug(slug: string): Promise<Case | undefined> {
  const data = await sanityFetch<Case>({ query: CASE_BY_SLUG_QUERY, params: { slug }, tags: [`case:${slug}`] })
  if (data) return normCase(data)
  return seedCases.find((c) => c.slug === slug)
}

function normCase(c: Case): Case {
  return { ...c, slug: slugString(c.slug) }
}

// ── Blog posts ────────────────────────────────────────────────────────────────

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const data = await sanityFetch<BlogPost[]>({ query: ALL_BLOG_POSTS_QUERY, tags: ['blogPost'] })
  if (data?.length) return data.map(normPost)
  return seedBlogPosts
}

export async function getLatestBlogPost(): Promise<BlogPost | undefined> {
  const data = await sanityFetch<BlogPost>({ query: LATEST_BLOG_POST_QUERY, tags: ['blogPost'] })
  if (data) return normPost(data)
  return seedBlogPosts[0]
}

export async function getLatestBlogPosts(n = 2): Promise<BlogPost[]> {
  const data = await sanityFetch<BlogPost[]>({ query: ALL_BLOG_POSTS_QUERY, tags: ['blogPost'] })
  if (data?.length) return data.map(normPost).slice(0, n)
  return seedBlogPosts.slice(0, n)
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const data = await sanityFetch<BlogPost>({ query: BLOG_POST_BY_SLUG_QUERY, params: { slug }, tags: [`blogPost:${slug}`] })
  if (data) return normPost(data)
  return seedBlogPosts.find((p) => p.slug === slug)
}

function normPost(p: BlogPost): BlogPost {
  return { ...p, slug: slugString(p.slug) }
}

// ── Insights ──────────────────────────────────────────────────────────────────

export async function getAllInsights(): Promise<Insight[]> {
  const data = await sanityFetch<Insight[]>({ query: ALL_INSIGHTS_QUERY, tags: ['insight'] })
  if (data?.length) return data.map((i) => ({ ...i, slug: slugString(i.slug) }))
  return seedInsights
}

export async function getInsightBySlug(slug: string): Promise<Insight | undefined> {
  const data = await sanityFetch<Insight>({ query: INSIGHT_BY_SLUG_QUERY, params: { slug }, tags: [`insight:${slug}`] })
  if (data) return { ...data, slug: slugString(data.slug) }
  return seedInsights.find((i) => i.slug === slug)
}

// ── Consultants ───────────────────────────────────────────────────────────────

export async function getAllConsultants(): Promise<Consultant[]> {
  const data = await sanityFetch<Consultant[]>({ query: ALL_CONSULTANTS_QUERY, tags: ['consultant'] })
  if (data?.length) return data.map((c) => ({ ...c, slug: slugString(c.slug) }))
  return seedConsultants
}

export async function getConsultantBySlug(slug: string): Promise<Consultant | undefined> {
  const data = await sanityFetch<Consultant>({ query: CONSULTANT_BY_SLUG_QUERY, params: { slug }, tags: [`consultant:${slug}`] })
  if (data) return { ...data, slug: slugString(data.slug) }
  return seedConsultants.find((c) => c.slug === slug)
}

// ── Opportunities ──────────────────────────────────────────────────────────────

export async function getAllOpportunities(): Promise<Opportunity[]> {
  const data = await sanityFetch<Opportunity[]>({ query: ALL_OPPORTUNITIES_QUERY, tags: ['opportunity'] })
  if (data?.length) return data
  return seedOpportunities
}

// ── Testimonials ───────────────────────────────────────────────────────────────

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const data = await sanityFetch<Testimonial[]>({ query: PUBLISHED_TESTIMONIALS_QUERY, tags: ['testimonial'] })
  if (data?.length) return data
  return seedTestimonials
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const data = await sanityFetch<Testimonial[]>({ query: FEATURED_TESTIMONIALS_QUERY, tags: ['testimonial'] })
  if (data?.length) return data
  return seedTestimonials.filter((t) => t.featured)
}

// ── Media mentions ─────────────────────────────────────────────────────────────

export async function getAllMediaMentions(): Promise<MediaMention[]> {
  const data = await sanityFetch<MediaMention[]>({ query: ALL_MEDIA_MENTIONS_QUERY, tags: ['mediaMention'] })
  if (data?.length) return data
  return seedMedia
}

// ── Partners ────────────────────────────────────────────

export async function getAllPartners(): Promise<Partner[]> {
  const data = await sanityFetch<Partner[]>({ query: ALL_PARTNERS_QUERY, tags: ['partner'] })
  if (data?.length) return data
  return seedPartners
}
