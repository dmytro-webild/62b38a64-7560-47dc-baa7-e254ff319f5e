"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Monitor, Palette, Zap } from "lucide-react";

export default function LandingPage() {
  const handleInquireClick = () => {
    window.location.href = "mailto:brightlinewebsolutions@gmail.com";
  };

  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="fluid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        { name: "Services", id: "#services" },
        { name: "Portfolio", id: "#portfolio" },
        { name: "About", id: "#about" },
        { name: "Pricing", id: "#pricing" },
        { name: "Contact", id: "#contact" }
      ]}
      brandName="Brightline Web"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{ variant: "gradient-bars" }}
      title="Elevating Brands Through Premium Web Design"
      description="Brightline Web crafts high-converting digital experiences that turn visitors into loyal customers. We blend aesthetics with strategy."
      tag="Crafting Premium Digital Growth"
      buttons={[{ text: "Get Your Free Strategy", onClick: handleInquireClick }]}
      mediaItems={[
        { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Dn41einsengmZoxwP3uYGIRn4w/tmp/a-professional-website-on-a-computer-wit-1778908537836-a8bbc78f.png", imageAlt: "minimalist abstract web design agency" },
        { imageSrc: "https://img.b2bpic.net/free-photo/businessman-pointing-his-presentation-futuristic-digital-screen_53876-102617.jpg?id=15556741", imageAlt: "minimalist abstract web design agency" }
      ]}
      mediaAnimation="blur-reveal"
      rating={5}
      ratingText="Trusted by Growing Businesses"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="inline-image"
      useInvertedBackground={false}
      titleSegments={[
        { type: "image", src: "http://img.b2bpic.net/free-photo/minimal-design-studio-abstract-composition_23-2148767215.jpg", alt: "service-top-image" },
        { type: "text", content: "Our Specialized Digital Services" }
      ]}
      features={[
        { icon: Monitor, title: "Web Design", description: "Custom websites tailored to your specific business goals and audience." },
        { icon: Zap, title: "Landing Pages", description: "High-conversion landing pages engineered to drive measurable results." },
        { icon: Palette, title: "Branding", description: "Defining your digital identity with sophisticated visuals and strategy." }
      ]}
      title="Our Specialized Digital Services"
      description="We offer end-to-end design solutions designed for performance and brand authority."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        { id: "p1", name: "Tech Startup Platform", price: "Case Study", imageSrc: "http://img.b2bpic.net/free-psd/computer-repair-template-design_23-2151454615.jpg" },
        { id: "p2", name: "Luxury Retail Experience", price: "Case Study", imageSrc: "http://img.b2bpic.net/free-vector/vintage-vaporwave-background_23-2148872602.jpg" },
        { id: "p3", name: "Digital SaaS Identity", price: "Case Study", imageSrc: "http://img.b2bpic.net/free-photo/ceramic-vases-with-decorative-branches-soft-lighting_24972-3108.jpg" },
        { id: "p4", name: "Professional Service Hub", price: "Case Study", imageSrc: "http://img.b2bpic.net/free-photo/feedback-review-good-service-4-star-icon-symbol-concept-yellow-background-3d-illustration_56104-1566.jpg" },
        { id: "p5", name: "Fitness Brand Portal", price: "Case Study", imageSrc: "http://img.b2bpic.net/free-psd/flat-design-business-landing-page-template_23-2149928631.jpg" },
        { id: "p6", name: "Creative Agency Portfolio", price: "Case Study", imageSrc: "http://img.b2bpic.net/free-photo/close-up-aluminum-tubes-half-used_23-2150919848.jpg" }
      ]}
      title="Selected Project Work"
      description="A glimpse into our recent design work for high-growth brands."
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Built for Results, Designed for Beauty"
      description={[
        "Brightline Web was founded on the belief that a website should be more than just a digital presence; it should be your most valuable asset.",        "We combine rigorous strategy with high-end visual design to ensure your business makes a lasting impression.",        "Our team focuses on long-term relationships, delivering tailored digital experiences that scale alongside your success."
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "starter",          
          badge: "Starter Site",          
          price: "$699 Setup / $59 per month",          
          subtitle: "Essential foundation for your digital presence",          
          buttons: [{ text: "Inquire", onClick: handleInquireClick }],
          features: ["3-page website", "Mobile-friendly design", "Domain connection", "Hosting included", "1 revision round", "Monthly hosting, security, and small edits"]
        },
        {
          id: "business",          
          badge: "Business Growth",          
          price: "$1199 Setup / $89 per month",          
          subtitle: "Scale your impact with professional tools",          
          buttons: [{ text: "Inquire", onClick: handleInquireClick }],
          features: ["5-page website", "Modern mobile-friendly design", "Custom branding and colors", "Testimonial section", "Gallery/portfolio section", "FAQ section", "Basic local SEO", "3 revision rounds", "Monthly hosting, small edits, and priority support"]
        }
      ]}
      title="Straightforward Investment Packages"
      description="Choose the level of engagement that aligns with your current growth phase."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        { id: "m1", value: "40%", description: "Avg. increase in conversion rate" },
        { id: "m2", value: "2x", description: "Faster load times on launch" },
        { id: "m3", value: "100%", description: "Custom design satisfaction" }
      ]}
      title="Impact by the Numbers"
      description="Our work drives tangible business growth through strategic design."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        { id: "f1", title: "How long does a project take?", content: "Most projects take 4-8 weeks depending on the complexity of your requirements." },
        { id: "f2", title: "What tools do you use?", content: "We leverage modern web technologies such as Next.js and Tailwind CSS for optimal speed and performance." },
        { id: "f3", title: "Do you offer maintenance?", content: "Yes, we provide ongoing care packages to ensure your digital platform stays current and optimized." }
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-businesswoman-with-newspaper-sitting-caf_23-2147876727.jpg"
      mediaAnimation="blur-reveal"
      title="Frequently Asked Questions"
      description="Common inquiries about our process and partnership."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{ variant: "gradient-bars" }}
      title="Let's Start Your Next Project"
      description="Ready to elevate your digital presence? We're here to help you get started."
      imageSrc="http://img.b2bpic.net/free-photo/blue-purple-abstract-background_53876-129583.jpg"
      mediaAnimation="blur-reveal"
      inputPlaceholder="Your business email"
      buttonText="Get Started"
      tag="Let's Talk"
      onSubmit={handleInquireClick}
    />
    <div className="flex flex-wrap gap-4 justify-center py-8">
        <button onClick={handleInquireClick} className="bg-primary-cta text-primary-cta-text px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity">
            Email Us
        </button>
        <a href="tel:3233243186" className="bg-secondary-cta text-secondary-cta-text px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity border border-accent">
            Call: 323-324-3186
        </a>
    </div>
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Brightline Web"
      leftLink={{ text: "Privacy Policy", href: "#" }}
      rightLink={{ text: "Terms & Conditions", href: "#" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}