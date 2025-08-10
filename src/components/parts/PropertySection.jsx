import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import PropertyCard from "../shared/PropertyCard";
import { property1, property2, property3 } from "@/assets/images";
import { InView } from "../ui/in-view";
import SmoothScrollLink from "../others/SmoothScrollLink";

const properties = [
    {
        id: "1",
        title: "Whispering Pines Estate",
        price: "₹ 140 000",
        area: "from 245-327 m²",
        tag: "Secluded Forest Area",
        imageUrl: property1,
    },
    {
        id: "2",
        title: "Green Meadow Lots",
        price: "₹ 120 000",
        area: "from 245-327 m²",
        imageUrl: property2,
    },
    {
        id: "3",
        title: "Horizon View Parcel",
        price: "₹ 110 000",
        area: "from 245-327 m²",
        imageUrl: property3,
    },
    {
        id: "4",
        title: "View Parcel",
        price: "₹ 210 000",
        area: "from 351-327 m²",
        imageUrl: property1,
    },
];

const PropertySection = () => {
    return (
        <div id="properties" name="properties" className="bg-main-background">
            <header className="container mx-auto px-6 pt-12">

                <InView
                    className="flex justify-end text-right text-4xl uppercase  leading-[1.1] font-extrabold  tracking-tight sm:text-5xl"
                >
                    {"Spotlight on Prime<br />Real Estate"}
                </InView>

                <InView>
                    <p className="mx-auto mt-4 text-right text-muted-foreground">
                        Discover our top picks of the week with our must-see properties collection.
                    </p>
                </InView>
                <hr className="mx-auto mt-8 w-24 border-t" aria-hidden="true" />
            </header>

            <main className="container mx-auto px-6">
                <section className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-[1fr_3fr]">
                    <aside className="space-y-4">
                        <p className="text-base leading-relaxed text-foreground/90">
                            These premier listings represent the best of the best in real estate.
                        </p>
                        <Button variant="hero" className="transition-smooth w-fit ring-2 ring-btn-orange">
                            <SmoothScrollLink to="land-finder">
                                Explore Now
                            </SmoothScrollLink>
                        </Button>
                    </aside>

                    <div className="relative">
                        <Carousel opts={{ align: "start" }} className="w-full">
                            <CarouselContent className="-ml-3">
                                {properties.map((p) => (
                                    <CarouselItem key={p.id} className="basis-full pl-3 sm:basis-1/2 lg:basis-1/3">
                                        <PropertyCard property={p} />
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="-left-10" />
                            <CarouselNext className="-right-10" />
                        </Carousel>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default PropertySection;
