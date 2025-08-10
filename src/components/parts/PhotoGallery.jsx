"use client";

import { Ref, forwardRef, useState, useEffect } from "react";
import { motion, useMotionValue } from "framer-motion";

import { cn } from "@/lib/utils";
import { InView } from "../ui/in-view";
import SmoothScrollLink from "../others/SmoothScrollLink";

export const PhotoGallery = ({ animationDelay = 0.5 }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const visibilityTimer = setTimeout(() => {
            setIsVisible(true);
        }, animationDelay * 1000);

        const animationTimer = setTimeout(() => {
            setIsLoaded(true);
        }, (animationDelay + 0.4) * 1000);

        return () => {
            clearTimeout(visibilityTimer);
            clearTimeout(animationTimer);
        };
    }, [animationDelay]);

    const containerVariants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    };

    const photoVariants = {
        hidden: () => ({
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
        }),
        visible: (custom) => ({
            x: custom.x,
            y: custom.y,
            rotate: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 70,
                damping: 12,
                mass: 1,
                delay: custom.order * 0.15,
            },
        }),
    };

    const photos = [
        {
            id: 1,
            order: 0,
            x: { base: "-30vw", md: "-320px" },
            y: { base: "5px", md: "15px" },
            zIndex: 41,
            direction: "left",
            src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=500&auto=format",
        },
        {
            id: 2,
            order: 1,
            x: { base: "-15vw", md: "-160px" },
            y: { base: "10px", md: "32px" },
            zIndex: 40,
            direction: "left",
            src: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=500&auto=format",
        },
        {
            id: 3,
            order: 2,
            x: "0px",
            y: { base: "5px", md: "8px" },
            zIndex: 30,
            direction: "right",
            src: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=500&auto=format",

        },
        {
            id: 4,
            order: 3,
            x: { base: "15vw", md: "160px" },
            y: { base: "10px", md: "22px" },
            zIndex: 20,
            direction: "right",
            src: "https://images.unsplash.com/photo-1452626212852-811d58933cae?q=80&w=500&auto=format",

        },
        {
            id: 5,
            order: 4,
            x: { base: "30vw", md: "320px" },
            y: { base: "15px", md: "44px" },
            zIndex: 10,
            direction: "left",
            src: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=500&auto=format"

        },
    ];

    return (
        <div className="relative md:block hidden">
            <div className="absolute inset-0 max-md:hidden top-[200px] -z-10 h-[300px] w-full bg-transparent bg-[linear-gradient(to_right,#57534e_1px,transparent_1px),linear-gradient(to_bottom,#57534e_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] dark:bg-[linear-gradient(to_right,#a8a29e_1px,transparent_1px),linear-gradient(to_bottom,#a8a29e_1px,transparent_1px)]"></div>

            <header className="container mx-auto px-6 pt-12">
                <InView
                    className="text-right flex justify-end text-4xl uppercase  leading-[1.1] font-extrabold  tracking-tight sm:text-5xl"
                >
                    {"Here When You<br />Need Us Most Important"}
                </InView>

                <InView>

                    <p className="mx-auto mt-4 text-right text-muted-foreground">
                        Discover our top picks of the week with our must-see properties collection.
                    </p>
                    <div className="flex justify-end mt-5">
                        <button
                            className="block h-full rounded-[17px] px-1 py-1 opacity-100 shadow-[0px_35px_43px_0px_rgba(244,77,4,0.16),0px_6px_12px_0px_rgba(244,77,4,0.32),0px_2px_0px_0px_rgb(191,54,0)]"
                            style={{
                                background: "linear-gradient(rgb(255,116,12) 0%, rgb(255,75,0) 100%)",
                            }}
                        >
                            <div
                                className="rounded-[14px] opacity-100 shadow-[inset_0px_0.602187px_0.602187px_-1.25px_rgba(255,255,255,0.157),inset_0px_2.28853px_2.28853px_-2.5px_rgba(255,255,255,0.14),inset_0px_10px_10px_-3.75px_rgba(255,255,255,0.055),inset_0px_0.602187px_0.602187px_-1.25px_rgba(255,255,255,0.424),inset_0px_2.28853px_2.28853px_-2.5px_rgba(255,255,255,0.376),inset_0px_10px_10px_-3.75px_rgba(255,255,255,0.15),inset_0px_-0.796192px_1.11467px_-1.25px_rgba(255,47,10,0.96),inset_0px_-2.41451px_3.38031px_-2.5px_rgba(255,47,10,0.88),inset_0px_-6.38265px_8.93571px_-3.75px_rgba(255,47,10,0.682),inset_0px_-20px_28px_-5px_rgba(255,47,10,0),inset_0px_-0.716573px_3.58286px_-1.25px_rgba(0,0,0,0.047),inset_0px_-2.17306px_10.8653px_-2.5px_rgba(0,0,0,0.043),inset_0px_-5.74439px_28.7219px_-3.75px_rgba(0,0,0,0.035),inset_0px_-18px_90px_-5px_rgba(0,0,0,0)]"
                                style={{
                                    backgroundColor: "rgb(255,92,0)",
                                }}
                            >
                                <div className="flex flex-col justify-start">
                                    <SmoothScrollLink to="faq">
                                        <p className="text-white text-base leading-[145%] uppercase hover:bg-black/5 rounded-full px-2 py-1">
                                            View More
                                        </p>
                                    </SmoothScrollLink>
                                </div>
                            </div>
                        </button>
                    </div>

                </InView>

                <hr className="mx-auto mt-8 w-24 border-t" aria-hidden="true" />
            </header>

            <div className="relative mb-8 h-[350px] w-full items-center justify-center lg:flex">
                <motion.div
                    className="relative mx-auto flex w-full max-w-7xl justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isVisible ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                >
                    <motion.div
                        className="relative flex w-full justify-center"
                        variants={containerVariants}
                        initial="hidden"
                        animate={isLoaded ? "visible" : "hidden"}
                    >
                        <div className="relative h-[220px] w-[220px]">
                            {[...photos].reverse().map((photo) => (
                                <motion.div
                                    key={photo.id}
                                    className="absolute left-0 top-0"
                                    style={{ zIndex: photo.zIndex }}
                                    variants={photoVariants}
                                    custom={{
                                        x: typeof photo.x === "object" ? (window.innerWidth < 768 ? photo.x.base : photo.x.md) : photo.x,
                                        y: typeof photo.y === "object" ? (window.innerWidth < 768 ? photo.y.base : photo.y.md) : photo.y,
                                        order: photo.order,
                                    }}
                                >
                                    <Photo
                                        width={window.innerWidth < 768 ? "35vw" : 220}
                                        height={window.innerWidth < 768 ? "35vw" : 220}
                                        src={photo.src}
                                        alt="Property"
                                        direction={photo.direction}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <p className="mx-auto mt-4 text-right text-muted-foreground">
                Nubien comes with dedicated support to help you launch and <br />maintain your site without friction.
            </p>

        </div>
    );
};

function getRandomNumberInRange(min, max) {
    if (min >= max) {
        throw new Error("Min value should be less than max value");
    }
    return Math.random() * (max - min) + min;
}

const MotionImage = motion(
    forwardRef(function MotionImage(props, ref) {
        return <img ref={ref} {...props} />;
    })
);

export const Photo = ({
    src,
    alt,
    className,
    direction,
    width,
    height,
    ...props
}) => {
    const [rotation, setRotation] = useState(0);
    const x = useMotionValue(200);
    const y = useMotionValue(200);

    useEffect(() => {
        const randomRotation =
            getRandomNumberInRange(1, 4) * (direction === "left" ? -1 : 1);
        setRotation(randomRotation);
    }, [direction]);

    function handleMouse(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left);
        y.set(event.clientY - rect.top);
    }

    const resetMouse = () => {
        x.set(200);
        y.set(200);
    };

    return (
        <motion.div
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            whileTap={{ scale: 1.2, zIndex: 9999 }}
            whileHover={{
                scale: 1.1,
                rotateZ: 2 * (direction === "left" ? -1 : 1),
                zIndex: 9999,
            }}
            whileDrag={{
                scale: 1.1,
                zIndex: 9999,
            }}
            initial={{ rotate: 0 }}
            animate={{ rotate: rotation }}
            style={{
                width: "230px",
                height: "230px",
                perspective: 400,
                transform: `rotate(0deg) rotateX(0deg) rotateY(0deg)`,
                zIndex: 1,
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none",
                touchAction: "none",
            }}
            className={cn(
                className,
                "relative mx-auto shrink-0 cursor-grab active:cursor-grabbing"
            )}
            onMouseMove={handleMouse}
            onMouseLeave={resetMouse}
            draggable={false}
            tabIndex={0}
        >
            <div className="relative h-full w-full p-1.5 bg-white overflow-hidden rounded-3xl shadow-sm">
                <MotionImage
                    className={cn("rounded-3xl w-[220px] h-[220px] object-cover")}
                    fill
                    src={src}
                    alt={alt}
                    {...props}
                    draggable={false}
                />
            </div>
        </motion.div>
    );
};
