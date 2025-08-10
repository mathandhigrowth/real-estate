import { Badge, User } from "lucide-react";

function FeatureSection() {
    return (
        <div className="w-full py-20">
            <div className="container mx-auto">
                <div className="flex flex-col gap-10">
                    <div className="flex gap-4 flex-col items-start">
                        <div>
                            <Badge>Platform</Badge>
                        </div>
                        <div className="flex gap-2 flex-col">
                            <h2 className="text-3xl md:text-5xl tracking-tighter max-w-xl font-regular text-left">
                                Something new!
                            </h2>
                            <p className="text-lg max-w-xl lg:max-w-lg leading-relaxed tracking-tight text-muted-foreground  text-left">
                                Managing a small business today is already tough.
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <div className="bg-secondary-brown/80 rounded-md shadow-xl h-full lg:col-span-2 p-3 aspect-[5/3] lg:aspect-auto flex justify-between flex-col">
                            <User className="w-5 h-5 stroke-1" />
                            <div className="flex flex-col text-white">
                                <h3 className="text-lg lg:text-xl tracking-tight font-bold uppercase">
                                    Fast Responses
                                </h3>
                                <p className="text-muted-foreground max-w-xs text-xs lg:text-sm">
                                    Get timely answers to your questions.
                                </p>
                            </div>
                        </div>

                        <div className="bg-secondary-brown/80 rounded-md aspect-[5/3] p-3 flex justify-between flex-col">
                            <User className="w-5 h-5 stroke-1" />
                            <div className="flex flex-col text-white">
                                <h3 className="text-lg lg:text-xl tracking-tight uppercase font-bold">
                                    Expert Guidance
                                </h3>
                                <p className="max-w-xs text-xs lg:text-sm">
                                    Our team understands both design and tech.
                                </p>
                            </div>
                        </div>

                        <div className="bg-secondary-brown/80 rounded-md aspect-[5/3] p-3 flex justify-between flex-col">
                            <User className="w-5 h-5 stroke-1" />
                            <div className="flex flex-col text-white">
                                <h3 className="text-lg lg:text-xl tracking-tight font-bold uppercase">
                                    Continuous Help
                                </h3>
                                <p className="max-w-xs text-xs lg:text-sm">
                                    Support doesn’t stop after launch.
                                </p>
                            </div>
                        </div>

                        <div className="bg-secondary-brown/80 rounded-md h-full lg:col-span-2 p-3 aspect-[5/3] lg:aspect-auto flex justify-between flex-col">
                            <User className="w-5 h-5 stroke-1" />
                            <div className="flex flex-col text-white">
                                <h3 className="text-lg lg:text-xl tracking-tight uppercase font-bold">
                                Get Instant Solution
                                </h3>
                                <p className="text-muted-foreground max-w-xs text-xs lg:text-sm">
                                    Our goal is to streamline SMB trade, making it easier and faster than ever.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FeatureSection
