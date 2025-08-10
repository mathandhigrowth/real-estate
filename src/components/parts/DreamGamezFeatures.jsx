import React from "react";
import * as Icons from "lucide-react";
import { InView } from "../ui/in-view";

export default function DreamGamezFeatures() {
    const bgStyle = {
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" width="100%" height="100%" viewBox="0 0 514 147" fill="none"><path d='M13.4187 14.4168C14.3189 6.31384 21.168 0.183594 29.3208 0.183594H497.124C506.66 0.183594 514.079 8.47253 513.026 17.9503L500.361 131.95C499.46 140.053 492.611 146.184 484.458 146.184H16.6554C7.11924 146.184 -0.299796 137.895 0.753194 128.417L13.4187 14.4168Z' fill='#556654'/></svg>`
        )}")`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center"
    };

    const FeatureCard = ({ number, title, description, icon: Icon }) => (
        <div id="faq" name="faq" className="flex items-center justify-start p-2 sm:p-4" style={bgStyle}>
            <div className="mx-2 sm:mx-4 w-full">
                <div className="flex flex-wrap sm:flex-nowrap items-stretch rounded-[20px]">
                    {/* Number Badge */}
                    <div className="md:-ml-12 -ml-6 flex items-center pr-3">
                        <svg
                            width="48"
                            height="48"
                            viewBox="0 0 100 100"
                            xmlns="http://www.w3.org/2000/svg"
                            className="drop-shadow-[2px_2px_5px_rgba(255,255,255,0.8)] shadow-2xl"
                        >
                            <path
                                d="M30 5 H70 Q75 5 80 15 L95 50 Q97 55 95 60 L80 85 Q75 95 70 95 H30 Q25 95 20 85 L5 50 Q3 45 5 40 L20 15 Q25 5 30 5Z"
                                fill="#556654"
                            />
                            <text
                                x="50%"
                                y="55%"
                                textAnchor="middle"
                                fill="white"
                                fontSize="40"
                                fontWeight="600"
                                dominantBaseline="middle"
                            >
                                {number}
                            </text>
                        </svg>
                    </div>

                    {/* Title & Description */}
                    <div className="flex-1 py-3 sm:py-4 pl-3 pr-2 sm:pr-4">
                        <div className="text-white text-base sm:text-lg font-semibold italic leading-tight">
                            {title}
                        </div>
                        <p className="mt-1 text-indigo-100/90 text-xs sm:text-sm leading-snug">
                            {description}
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="hidden sm:flex items-center">
                        <div className="h-[72px] w-[2px] bg-white/20 origin-center rotate-[9deg]" />
                    </div>

                    {/* Dynamic Icon */}
                    <div className="flex items-center justify-center px-3 sm:px-5 mt-3 sm:mt-0">
                        {Icon && <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#D4D5E5]" />}
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="bg-main-background">
            <header className="container mx-auto px-6 py-20">
                <InView className="text-center flex justify-center text-4xl uppercase leading-[1.1] font-extrabold tracking-tight sm:text-5xl">
                    {"Spotlight on Prime<br />Real Estate"}
                </InView>
                <InView>
                    <p className="mx-auto mt-4 text-center text-muted-foreground">
                        Discover our top picks of the week with our must-see properties collection.
                    </p>
                </InView>
                <hr className="mx-auto mt-8 w-24 border-t" aria-hidden="true" />
            </header>

            <div className="w-full px-4 sm:px-8">
                <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <FeatureCard
                        number="1"
                        title="Fast Responses"
                        description="Get Timely Answers to Your Question."
                        icon={Icons.MessageSquare}
                    />
                    <FeatureCard
                        number="2"
                        title="Expert Guidance"
                        description="Our Team Understands both Design and Tech."
                        icon={Icons.Lightbulb}
                    />
                    <FeatureCard
                        number="3"
                        title="Continuous Help"
                        description="Support Doesn't Stop After Launch."
                        icon={Icons.RefreshCw}
                    />
                    <FeatureCard
                        number="4"
                        title="Secure Platform"
                        description="Your Data is Safe with Us."
                        icon={Icons.Shield}
                    />
                    <div className="sm:col-span-2 flex sm:justify-center">
                        <div className="w-full max-w-[550px]">
                            <FeatureCard
                                number="5"
                                title="Customization"
                                description="Tailor Your Experience to Your Needs."
                                icon={Icons.Settings}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
