import {
    ContainerAnimated,
    ContainerScroll,
    ContainerStagger,
    ContainerSticky,
    GalleryCol,
    GalleryContainer
} from "@/components/ui/ContainerAnimated";
import GradientButton from "../ui/GradientButton";
import { estate1, estate2, estate3, estate4, heroImg1, heroImg2, heroImg3, property1, property2, property3 } from "@/assets/images";
import { MagneticButton } from "../ui/magnetic-button";
import { Link } from "react-router-dom";

const IMAGES_1 = [
    heroImg1,
    property2,
    heroImg3,


    estate4, estate2, estate3, estate1,


    property1,
    heroImg2,
    property3,


];

const IMAGES_2 = [
    property1,
    heroImg2,
    property3,

    heroImg1,
    property2,
    heroImg3,

    estate4, estate2, estate3, estate1,

    property1,


];

const IMAGES_3 = [
    estate4, estate2, estate3, estate1,

    heroImg1,
    property2,
    heroImg3,

    property1,
    heroImg2,
    property3,


];

export const RealEstateHeroSection = () => {
    return (
        <div id="home-hero" name="home-hero" className="relative bg-main-background">
            <ContainerStagger className="relative z-[20] -mb-12 place-self-center px-6 pt-12 text-center">
                <ContainerAnimated>
                    <h1 className="font-bold  tracking-tight leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase xl:text-6xl">
                        <span>Discover Land and Homes</span>
                        <br />
                    </h1>
                </ContainerAnimated>
                <ContainerAnimated>
                    <h1 className="font-bold  tracking-tight leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase xl:text-6xl">
                        <span>For </span>
                        <span className="text-btn-orange">Sale</span>
                    </h1>

                </ContainerAnimated>

                <ContainerAnimated className="my-4">
                    <p className="leading-normal tracking-tight text-muted-foreground">
                        Browse a wide range of land and homes available across top locations. Whether <br />
                        you're investing or settling down, find the perfect property with ease
                    </p>
                </ContainerAnimated>

                <ContainerAnimated>

                    <div className="flex justify-center items-center pt-2">
                        <MagneticButton>
                            <Link to="/contact">
                                <GradientButton label="Book a Call Now" />
                            </Link>
                        </MagneticButton>
                    </div>
                </ContainerAnimated>
            </ContainerStagger>

            <div
                className="pointer-events-none absolute z-10 h-[70vh] w-full"
                style={{
                    background: "linear-gradient(to right, gray, rebeccapurple, blue)",
                    filter: "blur(84px)",
                    mixBlendMode: "screen",
                }}
            />

            <ContainerScroll className="relative h-[350vh]">
                <ContainerSticky className="h-svh">
                    <GalleryContainer>
                        <GalleryCol yRange={["-10%", "2%"]} className="-mt-2">
                            {IMAGES_1.map((imageUrl, index) => (
                                <img
                                    key={index}
                                    className="aspect-video block h-auto max-h-full w-full rounded-md object-cover shadow"
                                    src={imageUrl}
                                    alt="gallery item"
                                />
                            ))}
                        </GalleryCol>

                        <GalleryCol className="mt-[-100%]" yRange={["15%", "5%"]}>
                            {IMAGES_2.map((imageUrl, index) => (
                                <img
                                    key={index}
                                    className="aspect-video block h-auto max-h-full w-full rounded-md object-cover shadow"
                                    src={imageUrl}
                                    alt="gallery item"
                                />
                            ))}
                        </GalleryCol>

                        <GalleryCol yRange={["-10%", "2%"]} className="-mt-2">
                            {IMAGES_3.map((imageUrl, index) => (
                                <img
                                    key={index}
                                    className="aspect-video block h-auto max-h-full w-full rounded-md object-cover shadow"
                                    src={imageUrl}
                                    alt="gallery item"
                                />
                            ))}
                        </GalleryCol>
                    </GalleryContainer>
                </ContainerSticky>
            </ContainerScroll>
        </div>
    );
};
