import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero";
import Navbar from "../components/Navbar";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const projects: HelixProject[] = [
  {
    src: "/projects/acelabs/radiant-ritual.jpg",
    title: "Acelabs — Skincare Campaign",
    href: "/portfolio/acelabs",
  },
  {
    src: "/projects/autohangar/gallery/media-01.jpg",
    title: "AutoHangar Service — Automotive Campaign",
    href: "/portfolio/autohangar",
  },
  {
    src: "/projects/benzac/cover.svg",
    title: "Benzac — Campaign Films",
    href: "/portfolio/benzac",
  },
  {
    src: "/projects/bharat-vedica/gallery/image-02.jpg",
    title: "Bharat Vedica — A2 Gir Cow Ghee",
    href: "/portfolio/bharat-vedica",
  },
  {
    src: "/projects/bharti-jewellers/gallery/image-02.jpg",
    title: "Bharti Jewellers — Jewellery Campaigns",
    href: "/portfolio/bharti-jewellers",
  },
  {
    src: "/projects/biluma/gallery/logo.jpg",
    title: "Biluma — Campaign Films",
    href: "/portfolio/biluma",
  },
  {
    src: "/projects/olivia/gallery/image-01.jpg",
    title: "Olivia Beauty — Cosmetics Campaigns",
    href: "/portfolio/olivia",
  },
  {
    src: "/projects/viopatch/gallery/image-09.jpg",
    title: "Viopatch — Pain Relief Campaigns",
    href: "/portfolio/viopatch",
  },
  {
    src: "/projects/7-aces/gallery/image-01.jpg",
    title: "7 Aces — Pune Badminton League Campaign",
    href: "/portfolio/7-aces",
  },
  {
    src: "/projects/connplex/gallery/image-01.jpg",
    title: "Connplex — Cinema Brand Campaigns",
    href: "/portfolio/connplex",
  },
  {
    src: "/projects/earthy-staples/gallery/image-01.jpg",
    title: "Earthy Staples — Food Campaigns",
    href: "/portfolio/earthy-staples",
  },
  {
    src: "/projects/great-white/gallery/image-02.jpg",
    title: "GreatWhite — Brand & Sports Campaigns",
    href: "/portfolio/great-white",
  },
  {
    src: "/projects/khelo-fantasy/gallery/image-01.jpg",
    title: "Khelo Fantasy Live — Fantasy Sports Campaign",
    href: "/portfolio/khelo-fantasy",
  },
  {
    src: "/projects/just-in-time/c1/justintime.watches_1642601239_2754661308071057208_2535601422.jpg",
    title: "Just In Time — Watch Campaigns",
    href: "/portfolio/just-in-time",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <Navbar baseHref="/portfolio-2" />
      <main className={`w-full ${poppins.variable} font-[family-name:var(--font-poppins)]`}>
        <HelixRibbonHero
          greeting="Selected"
          name="Work"
          portrait="/harshad.png"
          portraitAlt="Harshad Nimble, visual designer"
          projects={projects}
          brand="Harshad Nimble"
          links={[
            { label: "Home", href: "/" },
            { label: "Work", href: "/#work" },
            { label: "About", href: "/#about" },
            { label: "Contact", href: "/#connect" },
          ]}
          cta={{ label: "Let’s talk", href: "/#connect" }}
          count="( 14 selected projects )"
          bio="Brand and campaign work across beauty, automotive, food, sport, healthcare, entertainment, and jewellery."
          scrollHint="Scroll to explore"
          background="radial-gradient(50% 50% at 50% 50%, rgba(194, 242, 46, 0.36) 0%, rgba(217, 217, 217, 0) 100%), rgba(17,18,16,0.15)"
          foreground="#f6f6ef"
          fontHref={null}
          fontSans="var(--font-poppins)"
          fontDisplay="var(--font-poppins)"
          showNav={false}
        />
      </main>
    </>
  );
}
