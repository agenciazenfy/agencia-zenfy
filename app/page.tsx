import { Hero } from "@/components/sections/Hero";
import { VslSection } from "@/components/sections/VslSection";
import { ServicesMarquee } from "@/components/sections/ServicesMarquee";
import { AboutSection } from "@/components/sections/AboutSection";
import { SolutionsBento } from "@/components/sections/SolutionsBento";
import { SolutionsCarousel } from "@/components/sections/SolutionsCarousel";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Methodology } from "@/components/sections/Methodology";
import { Plans } from "@/components/sections/Plans";
import { Personalization } from "@/components/sections/Personalization";
import { Differentials } from "@/components/sections/Differentials";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { faq } from "@/content/faq";
import { faqJsonLd } from "@/lib/site-seo";
import { getFeaturedProjects, getPublishedTestimonials } from "@/lib/portfolio";

/** Projetos em destaque e depoimentos vêm do painel admin; a página é atualizada a cada 5 minutos. */
export const revalidate = 300;

export default async function HomePage() {
  const [featured, testimonials] = await Promise.all([getFeaturedProjects(), getPublishedTestimonials()]);
  return (
    <>
      <Hero />
      <VslSection />
      <ServicesMarquee />
      <AboutSection />
      <SolutionsBento />
      <SolutionsCarousel />
      <Ecosystem />
      <Methodology />
      <Plans />
      <Personalization />
      <Differentials />
      <BrandStatement />
      <PortfolioSection projects={featured} compact />
      <Testimonials testimonials={testimonials.slice(0, 6)} />
      <FAQ />
      <ContactSection />
      <JsonLd data={faqJsonLd(faq)} />
    </>
  );
}
