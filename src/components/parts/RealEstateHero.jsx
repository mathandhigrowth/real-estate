import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GradientButton from "../ui/GradientButton";
import { heroImg1, heroImg2, heroImg3 } from "@/assets/images";

const images = [heroImg1, heroImg2, heroImg3];

export default function RealEstateHero() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full min-h-screen font-sans relative overflow-hidden">
            {/* Background Slider */}
            <AnimatePresence>
                <motion.div
                    key={currentIndex}
                    className="absolute inset-0 bg-center bg-cover"
                    style={{
                        backgroundImage: `linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.20)), url(${images[currentIndex]})`,
                    }}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                />
            </AnimatePresence>

            {/* Hero Content */}
            <section className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-6xl flex flex-col items-center justify-center gap-6 sm:gap-8 z-10 text-center">
                    <h1 className="font-bold drop-shadow-2xl tracking-tight text-main-background leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                        <span>Discover Land and Homes</span>
                        <br />
                        <span>For </span>
                        <span className="text-btn-orange">Sale</span>
                    </h1>

                    <p className="max-w-3xl mx-auto text-main-background text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed">
                        Browse a wide range of land and homes available across top locations.
                        Whether you're investing or settling down, find the perfect property
                        with ease.
                    </p>

                    <div className="pt-2">
                        <GradientButton label="Book a Call Now" />
                    </div>
                </div>
            </section>
        </div>
    );
}
