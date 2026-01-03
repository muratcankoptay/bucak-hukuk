import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";

// Aggressive lazy loading for below-the-fold components
const StatsSection = dynamic(() => import("@/components/StatsSection"), {
  loading: () => <div className="min-h-[300px] bg-[#030712]" />,
  ssr: true,
});

const ServicesSection = dynamic(() => import("@/components/ServicesSection"), {
  loading: () => <div className="min-h-[400px] bg-[#faf9f7]" />,
  ssr: true,
});

const AboutSection = dynamic(() => import("@/components/AboutSection"), {
  loading: () => <div className="min-h-[400px] bg-[#faf9f7]" />,
  ssr: true,
});

const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"), {
  loading: () => <div className="min-h-[400px] bg-[#030712]" />,
  ssr: true,
});

const BlogSection = dynamic(() => import("@/components/BlogSection"), {
  loading: () => <div className="min-h-[400px] bg-[#faf9f7]" />,
  ssr: true,
});

const FAQSection = dynamic(() => import("@/components/FAQSection"), {
  loading: () => <div className="min-h-[400px] bg-[#faf9f7]" />,
  ssr: true,
});

const CTASection = dynamic(() => import("@/components/CTASection"), {
  loading: () => <div className="min-h-[300px] bg-[#030712]" />,
  ssr: true,
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
