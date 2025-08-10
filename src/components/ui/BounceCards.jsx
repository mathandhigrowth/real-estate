import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BounceCards({
    className = "",
    images = [],
    containerWidth = 400,
    containerHeight = 400,
    animationDelay = 0.5,
    animationStagger = 0.06,
    easeType = "spring", 
    transformStyles = [
        "rotate(10deg) translate(-170px)",
        "rotate(5deg) translate(-85px)",
        "rotate(-3deg)",
        "rotate(-10deg) translate(85px)",
        "rotate(2deg) translate(170px)"
    ]
}) {
    const cardVariants = {
        hidden: { scale: 0 },
        visible: (i) => ({
            scale: 1,
            transition: {
                delay: animationDelay + i * animationStagger,
                type: easeType,
                stiffness: 500,
                damping: 15
            }
        })
    };

    return (
        <div
            className={cn("relative", className)}
            style={{
                width: containerWidth,
                height: containerHeight
            }}
        >
            {images.map((src, idx) => (
                <motion.div
                    key={idx}
                    className={cn(
                        "card absolute w-[200px] aspect-square rounded-[30px] overflow-hidden",
                        "border-8 border-white dark:border-white/90",
                        "shadow-lg dark:shadow-black/20"
                    )}
                    style={{
                        transform: transformStyles[idx] !== undefined ? transformStyles[idx] : "none"
                    }}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    custom={idx}
                >
                    <img
                        className="w-full h-full object-cover"
                        src={src}
                        alt={`card-${idx}`}
                        loading="lazy"
                    />
                </motion.div>
            ))}
        </div>
    );
}
