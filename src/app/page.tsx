import { AboutSection } from "@/components/sections/AboutSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { Hero } from "@/components/sections/Hero";
import { SelectClients } from "@/components/sections/SelectClients";
import { Services } from "@/components/sections/Services";
import { StickyWordmark } from "@/components/StickyWordmark";
import { Sun } from "@/components/Sun";
import { resolveHomeContent } from "@/content/home";
import { sanityFetch } from "@/sanity/lib/client";
import { HOME_PAGE_QUERY } from "@/sanity/lib/queries";
import type { HomePageQueryResult } from "@/sanity/types";

export default async function Home() {
  const page = await sanityFetch<HomePageQueryResult>(HOME_PAGE_QUERY);
  const content = resolveHomeContent(page);

  return (
    <main className="flex flex-1 flex-col bg-navy">
      <div className="relative">
        <Hero />
        <StickyWordmark />
        <AboutSection
          heading={content.about.heading}
          body={content.about.body}
        />
        <Services
          heading={content.services.heading}
          intro={content.services.intro}
          items={content.services.items}
        />
        <SelectClients
          heading={content.clients.heading}
          clients={content.clients.items}
          cta={content.cta}
        />
        <FooterSection socials={content.footer.socials} />
        <Sun />
      </div>
    </main>
  );
}
