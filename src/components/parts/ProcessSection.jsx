import { useState, useRef, useEffect } from "react";
import { Brush, Code2Icon, HelpCircle, MapIcon, Search } from "lucide-react";
import { CardSticky, ContainerScroll } from "../cards-stack";
import { heroImg1, heroImg2, heroImg3, property1, property2 } from "@/assets/images";
import { GlowCard } from "../ui/GlowCard";

const PROCESS_PHASES = [
    {
        id: "process-1",
        title: "Property Research & Market Analysis",
        description:
            "We start by understanding your needs and researching the property market. This includes analyzing current trends, location advantages, pricing patterns, and comparable listings to ensure you make informed decisions.",
        icon: <Search className="h-5 w-5 text-purple-400" />,
        image: heroImg1,
    },
    {
        id: "process-2",
        title: "Site Visits & Virtual Tours",
        description:
            "Next, we arrange property site visits or high-quality virtual tours. This helps you visualize the space, evaluate amenities, and get a real sense of the property's potential before making commitments.",
        icon: <MapIcon className="h-5 w-5 text-purple-400" />,
        image: heroImg2,
    },
    {
        id: "process-3",
        title: "Property Design & Staging",
        description:
            "For sellers, we focus on staging and design enhancements to make the property stand out. From interior design tweaks to professional photography, we create an irresistible first impression.",
        icon: <Brush className="h-5 w-5 text-purple-400" />,
        image: heroImg3,
    },
    {
        id: "process-4",
        title: "Documentation & Legal Verification",
        description:
            "We handle all the paperwork, legal checks, and verification processes to ensure a smooth transaction. Our team coordinates with legal experts to confirm clear titles and secure agreements.",
        icon: <Code2Icon className="h-5 w-5 text-purple-400" />,
        image: property1,
    },
    {
        id: "process-5",
        title: "Closing & After-Sales Support",
        description:
            "Once everything is ready, we proceed with the closing process. We also provide after-sales support, assisting with moving logistics, property maintenance tips, and local service connections.",
        icon: <HelpCircle className="h-5 w-5 text-purple-400" />,
        image: property2,
    },
];

export default function ProcessSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const scrollY = window.scrollY;
            const scrollSpeed = 0.005; // adjust speed sensitivity
            const index = Math.floor(scrollY * scrollSpeed) % PROCESS_PHASES.length;

            // Ensure positive modulo result
            const loopIndex = ((index % PROCESS_PHASES.length) + PROCESS_PHASES.length) % PROCESS_PHASES.length;
            setActiveIndex(loopIndex);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div id="land-finder" name="land-finder" ref={containerRef} className="min-h-svh place-content-center mt-10 px-6">
            <div className="grid md:grid-cols-2 md:gap-8 xl:gap-12">

                {/* Left Side: Scrollable process cards */}
                <ContainerScroll className="min-h-[100vh] space-y-8 py-12">
                    {PROCESS_PHASES.map((phase, index) => (
                        <CardSticky
                            key={phase.id}
                            topOffset={"6rem"}
                            index={index + 2}
                            className="rounded-2xl border border-purple-900/30 bg-gradient-to-b from-[#0e0b16] to-[#1a142d] p-6 shadow-lg"
                        >
                            {/* Top Row */}
                            <div className="flex items-start justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-900/30">
                                    {phase.icon}
                                </div>
                            </div>

                            {/* Title */}
                            <h2 className="mt-4 text-lg font-semibold text-white">
                                {phase.title}
                            </h2>

                            {/* Divider */}
                            <div className="my-3 h-px w-full bg-purple-900/30"></div>

                            {/* Description */}
                            <p className="text-sm text-gray-400">{phase.description}</p>
                        </CardSticky>
                    ))}
                </ContainerScroll>

                {/* Right Side: Infinite looping images */}
                <div className="left-0 top-0 md:sticky mt-10 h-[300px] md:h-[550px] md:pt-36 flex items-center justify-center">
                    <img
                        src={PROCESS_PHASES[activeIndex]?.image}
                        alt={PROCESS_PHASES[activeIndex]?.title}
                        className="h-full w-full rounded-2xl shadow-lg object-cover transition-all duration-500"
                    />
                </div>
            </div>
        </div>
    );
}
