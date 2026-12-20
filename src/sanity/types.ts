import type { TextBlock } from "@/components/Text";

export type SlugQueryResult = {
  slug: string | null;
}[];

export type PageQueryResult = {
  title?: string | null;
  content?: TextBlock[] | null;
} | null;

export type SocialIconName = "instagram" | "linkedin" | "mail";

export type HomePageQueryResult = {
  about?: {
    title?: string | null;
    text?: string | null;
  } | null;
  services?: {
    title?: string | null;
    text?: string | null;
    accordion?: {
      _key?: string | null;
      title?: string | null;
      skills?: (string | null)[] | null;
    }[] | null;
  } | null;
  footer?: {
    title?: string | null;
    clients?: {
      _key?: string | null;
      text?: string | null;
      href?: string | null;
    }[] | null;
    cta?: {
      label?: string | null;
      href?: string | null;
    } | null;
    socials?: {
      _key?: string | null;
      label?: string | null;
      href?: string | null;
      icon?: string | null;
    }[] | null;
  } | null;
} | null;
