import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero";

const projects: HelixProject[] = [
  { src: "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1200&q=85", title: "Lirante — Food Delivery" },
  { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85", title: "Sugee — Loan Management" },
  { src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85", title: "Cinetrade — Digital Media" },
  { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85", title: "Sharpsell — Product Design" },
  { src: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=85", title: "Brand Identity" },
  { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85", title: "Digital Experiences" },
  { src: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=85", title: "Interface Explorations" },
  { src: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85", title: "Visual Identity System" },
  { src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85", title: "Campaign Design" },
  { src: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85", title: "Editorial Design" },
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85", title: "Motion Studies" },
  { src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85", title: "Web Design" },
];

export default function PortfolioPage() {
  return (
    <main className="w-full">
      <HelixRibbonHero
        greeting="Hey, I’m"
        name="Harshad Nimble"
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
        count="( 12 selected projects )"
        bio="Harshad Nimble is a visual designer creating brand systems, digital products, and motion with clarity and character."
        scrollHint="Scroll to explore"
        background="#111210"
        foreground="#f6f6ef"
      />
    </main>
  );
}
