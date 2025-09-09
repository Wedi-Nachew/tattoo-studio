const AboutUs = () => {
    return (
        <div className="relative flex size-full min-h-screen flex-col text-white group/design-root overflow-x-hidden">
            <div className="layout-container flex h-full grow flex-col">
                <div className="px-4 lg:px-20 py-10">
                    <div className="layout-content-container flex flex-col w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                            <div className="flex flex-col gap-6">
                                <div className="relative group aspect-[4/3] rounded-lg overflow-hidden">
                                    <div
                                        className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover rounded-lg transition-transform duration-500 ease-in-out group-hover:scale-110"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC-U66YJwzjOv3uIL90ATQJODSi2135BePCOkuQoMFetuCfJ8ZajbG7HGXiwhZQtSDdn-sDTXMt15scnEzwO9jtg99TpyzlWVVZCfugqkKEPBF58oP6jkUkaJybXVZp_8Snrzy-XQ7FqUtOxUNTKZe6gkLXExEFRC6ZXE70y3QQrnOGQ6jnFGLy7bISFkSGuuKq-92ESvBLAPZtMHBNctql4luS8dkPk1gP1XEIdiH8Mk1ZEYZm77vPbJgDhUs-gPX2UuSv2EC2elE")',
                                        }}
                                    ></div>
                                    <div className="absolute inset-0 bg-black/30"></div>
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black tracking-tighter mb-2">
                                        NEW TATTOO DESTINE
                                    </h2>
                                    <p className="text-gray-400 text-base leading-relaxed mb-4">
                                        Embark on a journey of self-expression
                                        with our custom tattoo designs. Our
                                        artists specialize in creating unique,
                                        meaningful tattoos that reflect your
                                        personal story and style.
                                    </p>
                                    <button className="inline-flex items-center justify-center rounded-md text-sm font-bold h-12 px-6 bg-[var(--primary-color)] text-white hover:bg-red-700 transition-colors">
                                        View More Tattoo
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-col gap-6">
                                <div className="relative group aspect-[4/3] rounded-lg overflow-hidden">
                                    <div
                                        className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover rounded-lg transition-transform duration-500 ease-in-out group-hover:scale-110"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDVyZB6YXY9YRhHLMPOYpoqyjTyZFG7-_FMeMdl8fXjBrGdWrKEtLlmvc4BP51MQjnI9IeywH9vGUKUvr7U2cp-nef7-EUXM-gpWavi881R_ysnomfW1yr4UmhUphwMyUrq9vLK18EITyM1eUADOdoYoUrfqY43mi-pPfLmbn2cDx2OSJQ3nDWxCc3PnJyyZYeBj-KzWTvJUdEB0c2mUgcTrmUtCGPyyzPnIgHgUotRmWvFIJT8zsp9XPSEpW2EIJPlq8Fj1hum9gw")',
                                        }}
                                    ></div>
                                    <div className="absolute inset-0 bg-black/30"></div>
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black tracking-tighter mb-2">
                                        TATTOO STUDIO STYLES
                                    </h2>
                                    <p className="text-gray-400 text-base leading-relaxed mb-4">
                                        Explore a diverse range of tattoo
                                        styles, from traditional to
                                        contemporary. Our studio is home to
                                        artists skilled in various techniques,
                                        ensuring your vision is brought to life
                                        with precision and artistry.
                                    </p>
                                    <button className="inline-flex items-center justify-center rounded-md text-sm font-bold h-12 px-6 bg-transparent border border-white text-white hover:bg-white hover:text-black transition-colors">
                                        Explore Styles
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="mt-20">
                            <h2 className="text-3xl font-black tracking-tighter text-center mb-8">
                                TATTOO STUDIO STYLES
                            </h2>
                            <div className="flex  md:justify-center border-b border-gray-700 mb-8 overflow-x-scroll no-scrollbar">
                                <div className="flex space-x-8">
                                    <a
                                        className="py-4 px-1 text-sm font-bold border-b-2 border-primary-color text-primary-color"
                                        href="#"
                                    >
                                        Japanese
                                    </a>
                                    <a
                                        className="py-4 px-1 text-sm font-bold border-b-2 border-transparent text-gray-400 hover:text-white hover:border-white transition-colors"
                                        href="#"
                                    >
                                        Geometric
                                    </a>
                                    <a
                                        className="py-4 px-1 text-sm font-bold border-b-2 border-transparent text-gray-400 hover:text-white hover:border-white transition-colors"
                                        href="#"
                                    >
                                        Blackwork
                                    </a>
                                    <a
                                        className="py-4 px-1 text-sm font-bold border-b-2 border-transparent text-gray-400 hover:text-white hover:border-white transition-colors"
                                        href="#"
                                    >
                                        Dotwork
                                    </a>
                                    <a
                                        className="py-4 px-1 text-sm font-bold border-b-2 border-transparent text-gray-400 hover:text-white hover:border-white transition-colors"
                                        href="#"
                                    >
                                        Realistic
                                    </a>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="relative group aspect-square rounded-lg overflow-hidden">
                                    <div
                                        className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover rounded-lg transition-transform duration-500 ease-in-out group-hover:scale-110"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB5TPUC8f6At-ZwscsjiNtnON1WS_c94T8OOuAUnusTcuZhyaNRpWQbA7bf2xvswwzE-Q12fwjsvHVWeTuUH83ax50fTlt0LHTn8N2WQpbUieEQxEibv0iP7w9jvcSvjqTUBbM3J7ZAC2gyL7ZRmaa1x6l61GmQzEuQ7h5cMq7xg7nHRYKGagAe3unkUMlgGXrnD77ow5kEIrfIluMPP8UZBPu2B9XzK5OtG_3pogSvffQTzAA0LHzVmHDHsNpfDI78ENik_WKJnls")',
                                        }}
                                    ></div>
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors"></div>
                                    <p className="absolute bottom-4 left-4 text-white text-lg font-bold">
                                        Irezumi
                                    </p>
                                </div>
                                <div className="relative group aspect-square rounded-lg overflow-hidden">
                                    <div
                                        className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover rounded-lg transition-transform duration-500 ease-in-out group-hover:scale-110"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCG9M_v1gHpMp0U2eu_Y7eIr17xEruXL4UajOBPfR7oFcIcjT97jAxa3kapOn4LygJ0uWyb95GMxDNWVF-mFcJUpHDDJ-m690xOVhv04x1CKX3jWU7vlNz6t7jeXXixrf9wijqLUvQ04aE5vLL6HH33YEKRwVaE5K5_LJeclwfhZPIXBCBUwLYs7isS6_jrwPj9ko4zw_7GOfdf7zQnRXDQrR7FcH65_NaWAyqvcY7baaox2HiAYstP1ID1DGImet3zmco94oSHI8k")',
                                        }}
                                    ></div>
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors"></div>
                                    <p className="absolute bottom-4 left-4 text-white text-lg font-bold">
                                        Oni Mask
                                    </p>
                                </div>
                                <div className="relative group aspect-square rounded-lg overflow-hidden">
                                    <div
                                        className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover rounded-lg transition-transform duration-500 ease-in-out group-hover:scale-110"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDq3C3ErMJMr2BHya0N6TqbEp8_yuxWAGNpfIACGTY54SKIOAYh-lsYiAy8aGqozdgsnaBSKHS52WzuAd3Mx94iHYsGnBxFAZAzR3NxnAYhIQir8ecZwGFGaCno9lDjWyj3pZ9GmKkyKRKE6dZUPz1WcVBRzdQtRcG2jMVMQ4ZXHqzaF-keVdRLgBc84cSbYvkzXQPASKbNShJyLv5zlc00bWOE_aara_667C6biFeoMkxQjAcE_1YXqbMNZ8SKa7dSDhTa7VHGai0")',
                                        }}
                                    ></div>
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors"></div>
                                    <p className="absolute bottom-4 left-4 text-white text-lg font-bold">
                                        Koi Fish
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
