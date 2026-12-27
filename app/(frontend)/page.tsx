import { Atmosphere } from "@/app/_components/Atmosphere/Atmosphere";
import { Contact } from "@/app/_components/Contact/Contact";
import { Hero } from "@/app/_components/Hero/Hero";
import { Intro } from "@/app/_components/Intro/Intro";
import { SiteFooter, SiteHeader } from "@/app/_components/SiteShell/SiteShell";
import { Team } from "@/app/_components/Team/Team";
import { Works } from "@/app/_components/Works/Works";
import { getArtists } from "@/app/_lib/artists";
import { getHome } from "@/app/_lib/home";
import styles from "./page.module.css";

export default async function HomePage() {
  const [home, artists] = await Promise.all([getHome(), getArtists()]);

  return (
    <>
      <SiteHeader sectionLinks />
      <main id="contenido" className={styles.page}>
        <Hero {...home.hero} />
        <Intro title={home.introTitle} />
        <Team artists={artists} />
        <Works />
        <Atmosphere media={home.atmosphere} />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
