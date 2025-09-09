const Hero = () => {
    return (
        <div className="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden">
            <div className="flex-grow">
                <div
                    className="relative flex h-full min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%), url('/hero_img.png')",
                    }}
                >
                    <div className="text-center text-white space-y-6 md:space-y-8">
                        <h1 className="font-bodoni text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter">
                            A Touch of Ink
                        </h1>
                        <p className="text-lg md:text-xl max-w-2xl mx-auto font-light text-gray-300">
                            Where artistry meets skin. Our talented artists are
                            dedicated to creating timeless pieces of body art
                            that tell your story.
                        </p>
                        <button className="inline-block min-w-[84px] max-w-[480px] cursor-pointer rounded-none h-12 px-8 md:h-14 md:px-12 bg-transparent border-1 border-primary-color text-primary-color text-sm font-medium uppercase tracking-widest transition-all duration-300 hover:bg-primary-color hover:text-white focus:outline-none focus:ring-1 focus:ring-primary-color focus:ring-offset-1 focus:ring-offset-black">
                            <span className="truncate">
                                Book an Appointment
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
