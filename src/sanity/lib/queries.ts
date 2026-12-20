import { defineQuery } from "next-sanity";

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    about {
      title,
      text
    },
    services {
      title,
      text,
      accordion[] {
        _key,
        title,
        skills
      }
    },
    footer {
      title,
      clients[] {
        _key,
        text,
        href
      },
      cta {
        label,
        href
      },
      socials[] {
        _key,
        label,
        href,
        icon
      }
    }
  }
`);

export const SLUGS_QUERY = defineQuery(`
  *[_type == "page" && defined(slug.current)]{
    "slug": slug.current
  }
`);

export const PAGE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "page" && slug.current == $slug][0]{
    title,
    content[]{
      _key,
      _type,
      _type == "textBlock" => {
        eyebrow,
        heading,
        body,
        alignment
      }
    }
  }
`);
