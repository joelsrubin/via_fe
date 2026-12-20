import type { HomePageQueryResult, SocialIconName } from "@/sanity/types";

/**
 * Maps Sanity's `homePage` singleton into the props the landing page sections
 * expect. No hardcoded copy lives here — everything rendered comes from the
 * CMS document.
 */

export type { SocialIconName };

export type ServiceItemContent = {
  id: string;
  title: string;
  skills: readonly string[];
};

export type ClientContent = {
  id: string;
  text: string;
  href: string;
};

export type SocialLinkContent = {
  id: string;
  label: string;
  href: string;
  icon: SocialIconName;
};

export type HomeContent = {
  about: {
    heading: string;
    body: string;
  };
  services: {
    heading: string;
    intro: string;
    items: readonly ServiceItemContent[];
  };
  clients: {
    heading: string;
    items: readonly ClientContent[];
  };
  cta: {
    label: string;
    href: string;
  };
  footer: {
    socials: readonly SocialLinkContent[];
  };
};

function clean(value: string | null | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

function isSocialIcon(value: string): value is SocialIconName {
  return value === "instagram" || value === "linkedin" || value === "mail";
}

export function resolveHomeContent(page: HomePageQueryResult): HomeContent {
  const cmsAbout = page?.about;
  const cmsServices = page?.services;
  const cmsFooter = page?.footer;
  const cmsCta = cmsFooter?.cta;

  const items = (cmsServices?.accordion ?? [])
    .filter((item) => clean(item._key) || clean(item.title) || item.skills?.length)
    .map((item, index) => ({
      id: clean(item._key) || `service-${index + 1}`,
      title: clean(item.title),
      skills: (item.skills ?? [])
        .map((skill) => clean(skill))
        .filter((skill) => skill.length > 0),
    }));

  const clients = (cmsFooter?.clients ?? [])
    .map((client, index) => ({
      id: clean(client._key) || `client-${index + 1}`,
      text: clean(client.text),
      href: clean(client.href),
    }))
    .filter((client) => client.text.length > 0);

  const socials = (cmsFooter?.socials ?? [])
    .map((social, index) => {
      const icon = clean(social.icon);
      return {
        id: clean(social._key) || `social-${index + 1}`,
        label: clean(social.label),
        href: clean(social.href),
        icon: isSocialIcon(icon) ? icon : null,
      };
    })
    .filter(
      (social): social is SocialLinkContent & { icon: SocialIconName } =>
        social.icon !== null && social.href.length > 0,
    );

  return {
    about: {
      heading: clean(cmsAbout?.title),
      body: clean(cmsAbout?.text),
    },
    services: {
      heading: clean(cmsServices?.title),
      intro: clean(cmsServices?.text),
      items,
    },
    clients: {
      heading: clean(cmsFooter?.title),
      items: clients,
    },
    cta: {
      label: clean(cmsCta?.label),
      href: clean(cmsCta?.href),
    },
    footer: {
      socials,
    },
  };
}
