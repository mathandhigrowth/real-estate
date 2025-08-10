import React from "react";

const deg2rad = (deg) => (deg * Math.PI) / 180;

export const ArcGallery = ({ images }) => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const radius = isMobile ? 140 : 280;
    const start = -160; // degrees
    const end = -20; // degrees
    const centerX = 50; // percent
    const centerY = isMobile ? 68 : 60; // percent

    return (
        <div className="relative w-full h-[260px] md:h-[360px] pointer-events-none select-none">
            {images.map((img, i) => {
                const t = images.length === 1 ? 0 : i / (images.length - 1);
                const angle = start + t * (end - start);
                const x = centerX + (radius * Math.cos(deg2rad(angle))) / (isMobile ? 3.2 : 6.4);
                const y = centerY + (radius * Math.sin(deg2rad(angle))) / (isMobile ? 3.2 : 6.4);
                const rot = (Math.random() - 0.5) * 20;

                return (
                    <div
                        key={i}
                        className="absolute -translate-x-1/2 -translate-y-1/2 drop-shadow-xl animate-fade-in"
                        style={{ left: `${x}%`, top: `${y}%`, rotate: `${rot}deg` }}
                    >
                        <div className="rounded-xl md:rounded-2xl bg-secondary/60 backdrop-blur  shadow-2xl overflow-hidden">
                            <img
                                src={img.src}
                                alt={img.alt}
                                width={192}
                                height={192}
                                loading="lazy"
                                className="block w-20 h-20 md:w-28 md:h-28 object-cover hover-scale"
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ArcGallery;
