import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FollowerPointerCard } from "../ui/FollowerPointerCard";
import { heroImg1, heroImg2, heroImg3 } from "@/assets/images";
import SmoothScrollLink from "../others/SmoothScrollLink";

export default function ThreeCardSection() {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 80%", "start 20%"],
    });

    const card1Y = useTransform(scrollYProgress, [0, 1], [60, 0]);
    const card2Y = useTransform(scrollYProgress, [0.1, 1], [60, 0]);
    const card3Y = useTransform(scrollYProgress, [0.2, 1], [60, 0]);

    const card1RotateY = useTransform(scrollYProgress, [0, 1], [-45, 0]);
    const card3RotateY = useTransform(scrollYProgress, [0, 1], [45, 0]);
    const card1RotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);
    const card3RotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);
    const card2RotateX = useTransform(scrollYProgress, [0, 1], [5, 0]);

    const scaleLeft = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
    const scaleMiddle = useTransform(scrollYProgress, [0, 1], [1.1, 1.05]);
    const scaleRight = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

    return (
        <div
            id="find-agent"
            name="find-agent"
            ref={sectionRef}
            className="pt-14 pb-10 font-sans bg-main-background "
        >
            <div className="w-full h-full flex items-center justify-center">
                <div
                    className="flex flex-col sm:flex-row flex-wrap justify-center gap-10 sm:gap-8 lg:gap-10 max-w-6xl items-center"
                    style={{ perspective: "2000px" }}
                >
                    {/* Card 1 */}
                    <FollowerPointerCard title="View Details">
                        <SmoothScrollLink to="gallery">
                            <motion.div
                                style={{
                                    y: card1Y,
                                    rotateY: card1RotateY,
                                    rotateX: card1RotateX,
                                    scale: scaleLeft,
                                }}
                                transition={{ type: "spring", stiffness: 70, damping: 14 }}
                                className="mx-auto w-[95%] sm:w-[300px] md:w-[320px] lg:w-[350px] 
h-[300px] sm:h-[320px] md:h-[360px] lg:h-[400px] 
rounded-[30px] sm:rounded-[35px] lg:rounded-[40px] 
overflow-hidden shadow-2xl ring-4 sm:ring-6 md:ring-8 ring-white"
                            >
                                <img
                                    src={heroImg1}
                                    alt="Showcase design 1"
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                        </SmoothScrollLink>
                    </FollowerPointerCard>

                    {/* Card 2 */}
                    <FollowerPointerCard title="View Details">
                        <SmoothScrollLink to="gallery">

                            <motion.div
                                style={{
                                    y: card2Y,
                                    rotateX: card2RotateX,
                                    scale: scaleMiddle,
                                }}
                                transition={{ type: "spring", stiffness: 70, damping: 14 }}
                                className="mx-auto w-[95%] sm:w-[300px] md:w-[320px] lg:w-[350px] 
h-[300px] sm:h-[320px] md:h-[360px] lg:h-[400px] 
rounded-[30px] sm:rounded-[35px] lg:rounded-[40px] 
overflow-hidden shadow-2xl ring-4 sm:ring-6 md:ring-8 ring-white"
                            >
                                <img
                                    src={heroImg2}
                                    alt="Showcase design 2"
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                        </SmoothScrollLink>
                    </FollowerPointerCard>

                    {/* Card 3 */}
                    <FollowerPointerCard title="View Details">
                        <SmoothScrollLink to="gallery">
                            <motion.div
                                style={{
                                    y: card3Y,
                                    rotateY: card3RotateY,
                                    rotateX: card3RotateX,
                                    scale: scaleRight,
                                }}
                                transition={{ type: "spring", stiffness: 70, damping: 14 }}
                                className="mx-auto w-[95%] sm:w-[300px] md:w-[320px] lg:w-[350px] 
h-[300px] sm:h-[320px] md:h-[360px] lg:h-[400px] 
rounded-[30px] sm:rounded-[35px] lg:rounded-[40px] 
overflow-hidden shadow-2xl ring-4 sm:ring-6 md:ring-8 ring-white"
                            >
                                <img
                                    src={heroImg3}
                                    alt="Showcase design 3"
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                        </SmoothScrollLink>
                    </FollowerPointerCard>
                </div>
            </div>
        </div>
    );
}
