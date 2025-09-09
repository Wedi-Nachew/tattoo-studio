import React, { useState, useEffect } from "react";

const testimonials = [
    {
        quote: "The level of artistry and professionalism at Ink & Soul is unmatched. My tattoo is more than I could have ever imagined.",
        author: "Alex Johnson",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfI9A1pmL7Cs67MgPwHf-v317zZ9SvXOKZPg7w1lYmM9SvCm1761k2cfk4isL-aBFz8ANxutI8pnoT0_f5xEF1i8UwKWIm05XXUjlCTyajVuHffvOVl4ikkHVUe6zI5fnWvopOZGNDAG7VPOV-42xueBSgn3tHZehiQjM9GAXfz81kj5f5iGciHZghad4gRinZBWuzHveBFPgxusDdsrvqZNOMeKYCagzODDWXeYPjO09_2yHMRGOVIcnvS9hvknyfYm2m3beIzN8",
    },
    {
        quote: "From the consultation to the final touch, the entire process was seamless. The artists truly listen to your vision.",
        author: "Samantha Lee",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfNth93J_RxAtMKLp346Blio2pfbvXnpGgaxVL37JyKDWVqJTy_9tSdrarjfsna2e6k_9tmkoilQ3h2pGaqYQXdG7yIYiLmYqK_znPHctRlvEksHnxkllvmHTUpj4ZR1C_mC1-lbSXqdgPoUdq9k4mSPe8zIMy3L3keTgH0C3y6QBjGYhR8TyKS5FeT9D2zYcK4Bspj1ZF_8jJ5AHOQoiES-icSgen1oS0JBGA8vL0sikHtApFfelUq1uF1qlvD0sNaxhUAoU4EIc",
    },
    {
        quote: "An incredible experience with talented artists. The studio has a great vibe, and I’m already planning my next piece.",
        author: "Michael Chen",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-byapkJUczvE3NEk4LPss_p2cUmO6zkC17wPxEUJONBm3GPELOnYv5g84XYGA72tUJCztFdoQDysweKIoy_uLNPasWgWrVW1-oCbAhd4a7PwGQTDO_comGADNe7DRbLtm776E7HBG3ik0_c2VBQxQD2j3-BJXGLuB6tKP5ctxJnN5ATLGEpeGRIZyaWuA1pZpAjloOzoOoAkzuoCzEqVjb-jZWveVvEhr60LQPed2K8caxdwYhQP4NoNOqOr6BonJZ6y0XlkKGqo",
    },
];

const ClientTestimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    // Auto slide every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const prevSlide = () => {
        setActiveIndex((prev) =>
            prev === 0 ? testimonials.length - 1 : prev - 1
        );
    };

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    return (
        <section className="py-16 px-4">
            <h2 className="text-white text-5xl font-bold leading-tight tracking-[-0.015em] text-center mb-12">
                Hear From Our Clients
            </h2>

            <div className="relative max-w-4xl mx-auto overflow-hidden">
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                    {testimonials.map((slide, index) => (
                        <div key={index} className="w-full flex-shrink-0">
                            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12">
                                <div
                                    className="w-full h-80 bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
                                    style={{
                                        backgroundImage: `url(${slide.image})`,
                                    }}
                                ></div>
                                <div className="flex flex-col gap-6 text-center md:text-left">
                                    <p className="text-[#9eb7b7] text-2xl font-normal leading-relaxed italic">
                                        “{slide.quote}”
                                    </p>
                                    <p className="text-white text-lg font-bold tracking-wider">
                                        - {slide.author}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Dots */}
                <div className="absolute inset-x-0 bottom-0 flex justify-center py-4 space-x-2">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`h-2 w-2 rounded-full transition-colors ${
                                activeIndex === i
                                    ? "bg-white"
                                    : "bg-gray-500 hover:bg-gray-400"
                            }`}
                        ></button>
                    ))}
                </div>

                {/* Prev Button */}
                <button
                    onClick={prevSlide}
                    className="absolute top-1/2 left-5 transform -translate-y-1/2 -translate-x-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/75 transition-colors"
                >
                    <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M15 19l-7-7 7-7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                        ></path>
                    </svg>
                </button>

                {/* Next Button */}
                <button
                    onClick={nextSlide}
                    className="absolute top-1/2 right-5 transform -translate-y-1/2 translate-x-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/75 transition-colors"
                >
                    <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M9 5l7 7-7 7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                        ></path>
                    </svg>
                </button>
            </div>

            <div className="flex px-4 py-8 justify-center mt-8">
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-6 bg-transparent text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary-color transition-colors duration-300">
                    <span className="truncate">Choose an Artist</span>
                </button>
            </div>
        </section>
    );
};

export default ClientTestimonials;
