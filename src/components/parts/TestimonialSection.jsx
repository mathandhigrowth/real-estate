"use client"

import * as React from "react"
import {
    CardTransformed,
    CardsContainer,
    ContainerScroll,
    ReviewStars,
} from "@/components/ui/card-stack"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { InView } from "../ui/in-view"

const TESTIMONIALS = [
    {
        id: "testimonial-3",
        name: "James S.",
        profession: "Frontend Developer",
        rating: 5,
        description:
            "Their innovative solutions and quick turnaround time made our collaboration incredibly successful. Highly recommended!",
        avatarUrl:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0",
    },
    {
        id: "testimonial-1",
        name: "Jessica H.",
        profession: "Web Designer",
        rating: 4.5,
        description:
            "The attention to detail and user experience in their work is exceptional. I'm thoroughly impressed with the final product.",
        avatarUrl:
            "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0",
    },
    {
        id: "testimonial-2",
        name: "Lisa M.",
        profession: "UX Designer",
        rating: 5,
        description:
            "Working with them was a game-changer for our project. Their expertise and professionalism exceeded our expectations.",
        avatarUrl:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0",
    },
    {
        id: "testimonial-4",
        name: "Jane D.",
        profession: "UI/UX Designer",
        rating: 4.5,
        description:
            "The quality of work and communication throughout the project was outstanding. They delivered exactly what we needed.",
        avatarUrl:
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0",
    },
]

export function TestimonialsVariant() {
    return (
        <section id="reviews" name="reviews" className="pt-0">
            <header className="container mx-auto px-4 sm:px-6 py-20">
                <InView
                    className="text-center flex justify-center text-4xl uppercase  leading-[1.1] font-extrabold  tracking-tight sm:text-5xl"
                >
                    <h1 className="text-center text-3xl sm:text-4xl md:text-5xl uppercase font-extrabold tracking-tight">
                        Testimonials
                    </h1>

                </InView>

                <InView>
                    <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground text-sm sm:text-base">
                        Discover our top picks of the week with our must-see properties collection.
                    </p>
                </InView>

                <hr className="mx-auto mt-8 w-16 sm:w-24 border-t" aria-hidden="true" />
            </header>

            <ContainerScroll className="container h-auto md:h-[250vh]">
                <div className="md:sticky md:left-0 md:top-0 md:pt-36 h-auto md:h-svh w-full py-8 sm:py-12">
                    <CardsContainer

                        className="mx-auto w-[75%]  max-w-[90%] h-[280px] md:h-[350px] sm:max-w-[400px]"
                    >
                        {TESTIMONIALS.map((testimonial, index) => (
                            <CardTransformed
                                arrayLength={TESTIMONIALS.length}
                                key={testimonial.id}
                                index={index + 2}
                                role="article"
                                aria-labelledby={`card-${testimonial.id}-title`}
                                aria-describedby={`card-${testimonial.id}-content`}
                                className="p-4 sm:p-6"
                            >

                                <div className="flex flex-col items-center space-y-4 text-center">
                                    <ReviewStars rating={testimonial.rating} />
                                    <div className="mx-auto w-full sm:w-4/5 text-sm sm:text-base">
                                        <blockquote cite="#">{testimonial.description}</blockquote>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 sm:gap-4 mt-4">
                                    <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                                        <AvatarImage
                                            src={testimonial.avatarUrl}
                                            alt={`Portrait of ${testimonial.name}`}
                                        />
                                        <AvatarFallback>
                                            {testimonial.name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <span className="block text-sm sm:text-lg font-semibold tracking-tight">
                                            {testimonial.name}
                                        </span>
                                        <span className="block text-xs sm:text-sm text-muted-foreground">
                                            {testimonial.profession}
                                        </span>
                                    </div>
                                </div>
                            </CardTransformed>
                        ))}
                    </CardsContainer>
                </div>
            </ContainerScroll>
        </section>
    )
}
