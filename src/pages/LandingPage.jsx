import { BounceCardsSection } from '@/components/parts/BounceCardsSection'
import { RealEstateHeroSection } from '@/components/parts/RealEstateHeroSection'
import FeatureSection from '@/components/parts/FeatureSection'
import PackedWithInnovationHero from '@/components/parts/PackedWithInnovationHero'
import { PhotoGallery } from '@/components/parts/PhotoGallery'
import PropertySection from '@/components/parts/PropertySection'
import RealEstateHero from '@/components/parts/RealEstateHero'
import ThreeCardSection from '@/components/parts/ThreeCardSection'
import React from 'react'
import { TestimonialsVariant } from '@/components/parts/TestimonialSection'
import DreamGamezFeatures from '@/components/parts/DreamGamezFeatures'
import InViewBasic from '@/components/others/InViewBasic'
import { InView } from '@/components/ui/in-view'
import ProcessSection from '@/components/parts/ProcessSection'
import AboutUsSection from '@/components/parts/AboutUsSection'
import { motion } from "framer-motion"
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CircularGalleryPage from '@/components/parts/CircularGalleryPage'

const LandingPage = () => {
    return (
        <div>
            <RealEstateHeroSection />

            <div className='container'>
                <PropertySection />
                <header className="container mx-auto px-6 pt-16">
                    <InView
                        className="text-left text-4xl uppercase  leading-[1.1] font-extrabold  tracking-tight sm:text-5xl"
                    >
                        {"Spotlight on Prime<br />Real Estate"}
                    </InView>
                    <InView>
                        <p className="mx-auto mt-4 text-left text-muted-foreground">
                            Discover our top picks of the week with our must-see properties collection.
                        </p>
                    </InView>
                    <hr className="mx-auto mt-8 w-24 border-t" aria-hidden="true" />
                </header>
                <ThreeCardSection />
                <AboutUsSection />
                <PhotoGallery />
                <header className="container mx-auto px-6 pt-12">

                    <InView
                        className="flex justify-center text-center text-4xl uppercase  leading-[1.1] font-extrabold  tracking-tight sm:text-5xl"
                    >
                        {"Popular States to<br />Buy Land"}
                    </InView>

                    <InView>
                        <p className="mx-auto mt-4 max-w-5xl text-center text-muted-foreground">
                            Looking to grow your company or brands exposure?The Land Market offers several
                            different sponsorship opportunities to put your company in front of our visitors.                        </p>
                    </InView>
                    <hr className="mx-auto mt-8 w-24 border-t" aria-hidden="true" />
                </header>

                <ProcessSection />

            </div>

            <div className="pt-12">
                <CircularGalleryPage />
            </div>

            <div className='container'>
                <DreamGamezFeatures />
                <TestimonialsVariant />
                <motion.div
                    className="mb-0 -mt-80 sm:mt-0 bg-[#202e44] text-white p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <div className="flex-1">
                        <h3 className="text-2xl font-medium mb-2">Ready to transform your space?</h3>
                        <p className="text-white/80">Let's create something beautiful together.</p>
                    </div>
                    <Link to="/contact" className='cursor-pointer'>
                        <motion.button
                            className="bg-[#88734C] hover:bg-[#88734C]/90 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-medium transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Get Started <ArrowRight className="w-4 h-4" />
                        </motion.button>

                    </Link>                </motion.div>
            </div>
        </div>
    )
}

export default LandingPage
