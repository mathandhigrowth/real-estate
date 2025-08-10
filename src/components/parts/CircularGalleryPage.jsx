import { Component as CircularGallery } from "@/components/ui/circular-gallery"
import { InView } from "../ui/in-view"
import { estate1, estate2, estate3, estate4, heroImg1, heroImg2, heroImg3, property1, property2, property3 } from "@/assets/images"
import SmoothScrollLink from "../others/SmoothScrollLink"
import { Link } from "react-router-dom"

const demoItems = [
    { image: heroImg1 },
    { image: heroImg2 },
    { image: heroImg3 },
    { image: property1 },
    { image: property2 },
    { image: property3 },
    { image: estate1 },
    { image: estate2 },
    { image: estate3 },
    { image: estate4 },
]

export default function CircularGalleryPage() {
    return (
        <div id="gallery" name="gallery" className="flex w-full h-screen py-20 flex-col justify-center items-center border border-purple-900/30 bg-gradient-to-b from-[#0e0b16] to-[#1a142d] shadow-lg">
            <header className="container mx-auto px-6">
                <InView className="text-center flex justify-center text-4xl uppercase leading-[1.1] font-extrabold tracking-tight text-white sm:text-5xl">
                    {"Packed with Innovation<br />"}
                </InView>
                <InView>
                    <p className="mx-auto mt-4 text-center text-white">
                        Pubien is packed with cutting-edge features designed to
                        elevate your agency or portfolio.                    </p>
                </InView>
                <hr className="mx-auto mt-8 w-24 border-t border-secondary-light" aria-hidden="true" />
            </header>

            <div className="w-full mx-auto h-[50vh] overflow-hidden relative border-none shadow-none">
                <CircularGallery
                    items={demoItems}
                    bend={3}
                    textColor="#ffffff"
                    borderRadius={0.1}
                    loop
                    auto
                    speed={5}
                    direction="right"
                />
            </div>

            <div>
                <button
                    className="block h-full rounded-[17px] px-2 py-2 opacity-100 shadow-[0px_35px_43px_0px_rgba(244,77,4,0.16),0px_6px_12px_0px_rgba(244,77,4,0.32),0px_2px_0px_0px_rgb(191,54,0)]"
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
                            <Link to="contact">
                                <p className="text-white text-base leading-[145%] uppercase hover:bg-black/5 rounded-full px-6 py-1">
                                    Book Now
                                </p>
                            </Link>
                        </div>
                    </div>
                </button>

            </div>

        </div>
    )
}
