import { defineQuery } from "groq";

// Field lists are repeated rather than shared, so TypeGen can read each query.

/** Every public piece, newest first. */
export const WORK_QUERY = defineQuery(`
  *[_type == "piece" && visibility == "public" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    language,
    featured,
    summaryHe,
    summaryEn,
    externalUrl,
    "outlet": outlet->{ nameHe, nameEn },
    "format": format->{ "slug": slug.current, titleHe, titleEn },
    "topics": topics[]->{ "slug": slug.current, titleHe, titleEn },
    "print": printFile.asset->{ url, mimeType }
  }
`);

/** One piece by slug, public or unlisted. */
export const PIECE_QUERY = defineQuery(`
  *[_type == "piece" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    language,
    section,
    summaryHe,
    summaryEn,
    externalUrl,
    visibility,
    "outlet": outlet->{ nameHe, nameEn },
    "format": format->{ "slug": slug.current, titleHe, titleEn },
    "topics": topics[]->{ "slug": slug.current, titleHe, titleEn },
    "print": printFile.asset->{ url, mimeType }
  }
`);

/** Slugs of every piece, public or unlisted, for prerendering. */
export const PIECE_SLUGS_QUERY = defineQuery(`
  *[_type == "piece" && defined(slug.current)].slug.current
`);

/**
 * Topics and formats for the Work page filters. A category with fewer than
 * three public pieces stays out of the filters (CLAUDE.md section 6).
 */
export const FILTERS_QUERY = defineQuery(`{
  "topics": *[_type == "topic"] | order(order asc) {
    "slug": slug.current, titleHe, titleEn,
    "count": count(*[_type == "piece" && visibility == "public" && references(^._id)])
  }[count >= 3],
  "formats": *[_type == "format"] | order(order asc) {
    "slug": slug.current, titleHe, titleEn,
    "count": count(*[_type == "piece" && visibility == "public" && references(^._id)])
  }[count >= 3]
}`);

/** The single site settings document: name, tagline, bio, portrait and contact links. */
export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0] {
    nameHe,
    nameEn,
    taglineHe,
    taglineEn,
    bioHe,
    bioEn,
    locationHe,
    locationEn,
    "portrait": portrait.asset->{ url, "width": metadata.dimensions.width, "height": metadata.dimensions.height },
    email,
    linkedinUrl,
    muckRackUrl
  }
`);

/** All outlets, for the About page. */
export const OUTLETS_QUERY = defineQuery(`
  *[_type == "outlet"] | order(nameEn asc) { _id, nameHe, nameEn }
`);
