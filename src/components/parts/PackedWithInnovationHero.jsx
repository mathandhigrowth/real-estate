import React from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function PackedWithInnovationHero() {
    // Number of images in the arc
    const totalImages = 15;

    // Automatically generate images around the arc
    const images = Array.from({ length: totalImages }).map((_, i) => {
        const degStart = 190; // starting angle
        const spacing = 15; // degrees between images
        const deg = 180 + i * spacing;
        const isEven = i % 2 === 0;

        return {
            deg,
            size: isEven ? "w-28 h-28" : "w-24 h-24",
            img: `https://placehold.co/${isEven ? 224 : 192}x${isEven ? 224 : 192}`,
        };
    });

    // Adjust radius based on screen size
    const getTranslate = () => {
        if (typeof window === "undefined") return { x: 450, y: -200 }; // default (SSR)
        if (window.innerWidth < 640) return { x: 250, y: -150 }; // mobile
        if (window.innerWidth < 1024) return { x: 400, y: -180 }; // tablet
        return { x: 520, y: -200 }; // desktop
    };

    const translate = getTranslate();

    // Rotation animation variants for continuous rolling
    const arcVariants = {
        animate: {
            rotate: 360,
            transition: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
            },
        },
    };

    return (
        <div className="w-full h-[100vh] font-sans  overflow-y-visible">
            <section className="relative w-full h-full flex items-center justify-center">
                {/* Image Arc Behind */}
                <motion.div
                    className="absolute inset-0 mt-96 flex items-center justify-center z-0 pointer-events-none"
                    variants={arcVariants}
                    animate="animate"
                    style={{
                        transformStyle: "preserve-3d",
                        originX: "50%",
                        originY: "50%",
                    }}
                >
                    {images.map((item, idx) => {
                        // Convert angle to radians
                        const rad = (item.deg * Math.PI) / 180;

                        // Compute small tilts so images face slightly toward the viewer as they curve.
                        // tweak multipliers (12, 6, 40) to taste
                        const tiltY = Math.sin(rad) * 12; // left/right tilt
                        const tiltX = Math.cos(rad) * 6; // front/back tilt
                        const translateZ = Math.cos(rad) * 40; // small pop-out for depth

                        // Compose the transform:
                        // 1) rotate the whole layer to angle
                        // 2) translate along the arc radius
                        // 3) apply a z offset for depth
                        // 4) rotate back so the image faces outward
                        // 5) apply small 3D tilts (rotateX/rotateY)
                        const transform = `rotate(${item.deg}deg) translateX(${translate.x}px) translateY(${translate.y}px) translateZ(${translateZ}px) rotate(-${item.deg}deg) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;

                        return (
                            <div
                                key={idx}
                                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
                                style={{
                                    transform,
                                    // ensure sub-elements' 3D transforms are preserved
                                    transformStyle: "preserve-3d",
                                }}
                            >
                                <div
                                    className={`${item.size} rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl`}
                                    // keep images crisp in 3D and slightly glossy feel with subtle backdrop
                                    style={{
                                        backfaceVisibility: "hidden",
                                        WebkitBackfaceVisibility: "hidden",
                                    }}
                                >
                                    <img
                                        src={item.img}
                                        alt=""
                                        className="w-full h-full object-cover"
                                        // Prevent image smoothing when transformed in 3D
                                        style={{
                                            display: "block",
                                            backfaceVisibility: "hidden",
                                            WebkitBackfaceVisibility: "hidden",
                                        }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </motion.div>

                {/* Text & Button */}
                <div className="relative z-10 text-center">
                    {/* Features Badge */}
                    <div className="flex justify-center">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-blue/50 ring-1 ring-white/10">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-main-background/10">
                                <Zap className="h-3.5 w-3.5 text-main-background" />
                            </span>
                            <span className="text-sm font-semibold text-main-background">
                                Features
                            </span>
                        </div>
                    </div>

                    {/* Headings */}
                    <h1 className="text-main-background font-bold leading-none tracking-tight text-[48px] md:text-[64px] mt-6">
                        Packed with Innovation
                    </h1>
                    <p className="max-w-[740px] mx-auto mt-6 text-base md:text-lg text-main-background/80 leading-relaxed">
                        Pubien is packed with cutting-edge features designed to elevate your
                        agency or portfolio.
                    </p>

                    {/* Button */}
                    <div className="mt-8">
                        <button className="px-8 py-4 rounded-full text-white font-semibold ring-1 ring-white/10 bg-[#FFA500] hover:opacity-95 transition">
                            Book Now
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}




// import React from "react";
// import { Zap } from "lucide-react";

// export default function PackedWithInnovationHero() {
//     const images = [
//         { deg: 192, size: "w-24 h-24", img: "https://placehold.co/192x192" },
//         { deg: 208, size: "w-24 h-24", img: "https://placehold.co/192x192" },
//         { deg: 224, size: "w-24 h-24", img: "https://placehold.co/192x192" },
//         { deg: 240, size: "w-28 h-28", img: "https://placehold.co/224x224" },
//         { deg: 256, size: "w-24 h-24", img: "https://placehold.co/192x192" },
//         { deg: 272, size: "w-32 h-32", img: "https://placehold.co/256x256" },
//         { deg: 288, size: "w-24 h-24", img: "https://placehold.co/192x192" },
//         { deg: 304, size: "w-28 h-28", img: "https://placehold.co/224x224" },
//         { deg: 320, size: "w-24 h-24", img: "https://placehold.co/192x192" },
//         { deg: 336, size: "w-24 h-24", img: "https://placehold.co/192x192" },
//         { deg: 352, size: "w-24 h-24", img: "https://placehold.co/192x192" },
//     ];

//     const getTranslateX = () => {
//         if (typeof window === "undefined") return 350;
//         if (window.innerWidth < 640) return 200;
//         if (window.innerWidth < 1024) return 350;
//         return 500;
//     };

//     return (
//         <div className="w-full h-[100vh] font-sans bg-[radial-gradient(120%_100%_at_50%_0%,rgba(29,39,82,0.92)_0%,rgba(29,39,82,0.88)_40%,rgba(29,39,82,0.82)_70%,rgba(29,39,82,0.78)_100%)]">
//             <section className="relative w-full h-full flex items-center justify-center">

//                 {/* Image Circle Behind */}
//                 <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
//                     {images.map((item, idx) => (
//                         <div
//                             key={idx}
//                             className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
//                             style={{
//                                 transform: `
//                                     rotate(${item.deg}deg)
//                                     translateX(${getTranslateX()}px)
//                                     rotate(-${item.deg}deg)
//                                 `,
//                             }}
//                         >
//                             <div
//                                 className={`${item.size} rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl`}
//                             >
//                                 <img
//                                     src={item.img}
//                                     alt=""
//                                     className="w-full h-full object-cover"
//                                 />
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Text & Button Content */}
//                 <div className="relative z-10 text-center">
//                     {/* Features Badge */}
//                     <div className="flex justify-center">
//                         <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-blue/50 ring-1 ring-white/10">
//                             <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-main-background/10">
//                                 <Zap className="h-3.5 w-3.5 text-main-background" />
//                             </span>
//                             <span className="text-sm font-semibold text-main-background">
//                                 Features
//                             </span>
//                         </div>
//                     </div>

//                     {/* Headings */}
//                     <h1 className="text-main-background font-bold leading-none tracking-tight text-[64px] md:text-[72px] mt-6">
//                         Packed with
//                     </h1>
//                     <h1 className="text-main-background font-bold leading-none tracking-tight text-[64px] md:text-[72px] mt-2">
//                         Innovation.
//                     </h1>
//                     <p className="max-w-[740px] mx-auto mt-6 text-base md:text-lg text-main-background/80 leading-relaxed">
//                         Nubien is packed with cutting-edge features designed to elevate your
//                         agency or portfolio.
//                     </p>

//                     {/* Button */}
//                     <div className="mt-8">
//                         <button className="px-8 py-4 rounded-full text-main-background font-semibold ring-1 ring-white/10 bg-primary-blue hover:opacity-95 transition">
//                             Book an Appointment
//                         </button>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// }
