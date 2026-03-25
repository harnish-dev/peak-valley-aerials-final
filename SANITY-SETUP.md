# Sanity CMS Setup — Peak Valley Aerials

## Quick Start (Option A: Sanity-Hosted Studio)

```bash
cd studio
npm install
npx sanity deploy
```

When prompted for a hostname, enter `peakvalleyaerials`. Your studio will be live at:

**https://peakvalleyaerials.sanity.studio**

The `/studio` route on the main site automatically redirects there.

---

## Content Types

| Type | Description | What to manage |
|------|-------------|----------------|
| **Site Settings** | Company info, phone, email, stats, certifications | Global data used across pages |
| **Blog Posts** | Articles with rich text, images, SEO | Blog section |
| **Portfolio Projects** | Case studies with image galleries | Projects / portfolio |
| **Services** | Service pages with features, packages, pricing | Service detail pages |
| **Testimonials** | Client reviews with star ratings | Homepage testimonials |
| **FAQs** | Question/answer pairs, assignable to pages | FAQ sections |
| **Location Pages** | City landing pages (Houston, Dallas, etc.) | Location SEO pages |
| **Team Members** | Bios, credentials, photos | About page team section |

## Environment Variables

The main app uses these (already configured):

```env
VITE_SANITY_PROJECT_ID=ei5aohux
VITE_SANITY_DATASET=production
```

## How It Works

1. Brian edits content in Sanity Studio (`peakvalleyaerials.sanity.studio`)
2. The React app fetches content via GROQ queries at runtime
3. If Sanity is unavailable, hardcoded fallback data is shown
4. No rebuild or redeployment needed — changes appear on next page load

## Key Files

| File | Purpose |
|------|---------|
| `src/lib/sanitySchemas.ts` | Schema definitions (reference) |
| `src/lib/sanityQueries.ts` | GROQ queries + typed fetch functions |
| `src/lib/sanityClient.ts` | Sanity client config |
| `src/hooks/useSanityData.ts` | React hooks with fallback support |
| `studio/` | Standalone Sanity Studio (React 19) |
| `studio/schemas/index.ts` | Studio schema definitions |

## Local Development

Run the studio locally:

```bash
cd studio
npm install
npm run dev
# Opens at http://localhost:3333
```

## Updating Schemas

If you add/change a content type:

1. Update `studio/schemas/index.ts` (the Studio uses this)
2. Update `src/lib/sanitySchemas.ts` (reference for the main app)
3. Add GROQ queries in `src/lib/sanityQueries.ts`
4. Add hooks in `src/hooks/useSanityData.ts`
5. Redeploy studio: `cd studio && npx sanity deploy`
