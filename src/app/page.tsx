import { AboutSection } from "@/components/sections/about-section"
import { ContactSection } from "@/components/sections/contact-section"
import { CredibilitySection } from "@/components/sections/credibility-section"
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section"
import { Footer } from "@/components/sections/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { ProcessSection } from "@/components/sections/process-section"
import { ResultsSection } from "@/components/sections/results-section"
import { TechnologiesSection } from "@/components/sections/technologies-section"
import { TimelineSection } from "@/components/sections/timeline-section"
import { Navbar } from "@/components/shared/navbar"

export default function HomePage() {
    return (
        <>
            <Navbar />
            <main id="conteudo">
                <HeroSection />
                <CredibilitySection />
                <AboutSection />
                <FeaturedProjectsSection />
                <ResultsSection />
                <TimelineSection />
                <TechnologiesSection />
                <ProcessSection />
                <ContactSection />
            </main>
            <Footer />
        </>
    )
}

