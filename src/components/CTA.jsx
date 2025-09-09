const CTA = () => {
    return (
        <section className="relative py-24 md:py-32">
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-black opacity-60"></div>
                <img
                    alt="Tattoo art background"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4WQ86zJX0JL8R8leLFlyX5hTwkshG2ND0lsKrJzkrvL5jwFiYtowWrFnToMAYCM6k7YU8LJCNQik2b-B6r6NxOMyGWdUiEG223YyYQXCmM0J0bkJ1vNnuuqkNvmGilYTKOHPEDsB2r_G9KSsBi8V4AJHi0FE6u5i1-xjlybBikD-rHv61CGuKHo7u-auYNbSpt6KT196g1LkGqtfovby_3Ecqwb06PuURH4gcp2R0dbq_s_m4gUzqHUOCbOtu7la8mzvRU-1MR7c"
                />
            </div>
            <div className="container mx-auto px-6 relative">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                        <h2
                            className="text-7xl md:text-9xl font-black text-white uppercase tracking-tighter -ml-16 md:-ml-24 transform -translate-y-10 opacity-20"
                            style={{
                                writingMode: "vertical-rl",
                                textOrientation: "mixed",
                            }}
                        >
                            Eternal
                        </h2>
                        <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter absolute top-1/2 left-0 -translate-y-1/2">
                            Eternal
                            <br />
                            Tattoo
                        </h2>
                    </div>
                    <div className="space-y-8">
                        <p className="text-lg text-gray-300 leading-relaxed">
                            At Eternal Tattoo, we believe in the power of
                            self-expression through art. Our studio is a
                            sanctuary for creativity, where skilled artists
                            transform your visions into timeless masterpieces.
                            With a commitment to quality, safety, and
                            individuality, we ensure every tattoo is a
                            reflection of your unique story.
                        </p>
                        <button className="inline-flex items-center justify-center rounded-md h-12 px-8 bg-[var(--primary-color)] text-white text-base font-bold tracking-wide hover:bg-red-700 transition-colors">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
