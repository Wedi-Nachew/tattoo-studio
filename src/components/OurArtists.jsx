import React from "react";

const artists = [
    {
        name: `Alex "Inksmith" Chen`,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0J8iAyCi0PZlCkoiaGmvX5hVZ11-MudBnIKDSRGmMRjbOCsQq7GoeQ8hmr9JMm08UBhgyYt-bLkL8tPldH2TcS0s_JWYx3mDIbWMtqQBGhqqPMPkxqtX17HCkjB0jjnwl3Npu4VuosmiIGqbMsDKrBBquvE6ww5qDYibykivQ1SgjppO5iMYGKghXDSFxa4HV-H6GlMzizhl18moT02qREf-9zRY4Jy43RZwtF_RpHpSBzEzhg2IJQvvcU3mtCQOclLiLAwLLmXo",
    },
    {
        name: `Maria "Geometrica" Flores`,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBY2QqBJO0-Do9F35FQzT9BMgjK0T3kDgd2m_JCEmve_tHTJVkhDNQL5Yaq4CGLLyE0u3A2vKwIdyV0dBgRLdqkT30mZ7R0ZynoVZQZAwQvd_JGUpXoFuIX30Nd3NkxKzn7ya7UoeErtTK25RSHAod6oUCigiifMd6rjRCtN6F05e_4abcngnwl6P8l4MUAWBMjq9B5D6PHoDAjnfVesX31eZaoRC_bMF5PftolSEcEM8FHlLSR7_NZkYuaXkvO4dLYMC1JD2r2PiY",
    },
    {
        name: `Leo "Shadow" Williams`,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqWEXDIBtJ_EvCarWd1-Fv1g6Gra9_j2f7iWI2ehb5iRqs9AopNM5sL_v6b8SvEWyWifEXBSAc2PFOKXp_b6G4DYEPUNXyAdpTNtIWm3YIcgosB-qJhQWPWUog7vqxCTHTyF89N75XD2VVJlVjDhoPumdv9Ex4__GyTYgBsFzHKNlAP7pciwPqy4xPOItD0VaNknD2cbKwk_b9FofqQ-hyHvqYscq7wYbiP16nCdPrShKFwRcnSSZQa10vj9uyK9O7KSQwbp3XLME",
    },
];

const ArtistGrid = () => {
    return (
        <section className="py-16 px-4 bg-black flex">
            {/* Vertical Title */}
            <div className="hidden lg:flex items-center justify-center pr-8">
                <h2
                    className="font-bodoni text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white"
                    style={{ writingMode: "vertical-rl" }}
                >
                    <span className="rotate-180 inline-block">Artists</span>
                </h2>
            </div>

            {/* Artist Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-1">
                {artists.map((artist, index) => (
                    <div
                        key={index}
                        className="relative group overflow-hidden rounded-lg shadow-lg"
                    >
                        {/* Artist Image */}
                        <img
                            src={artist.img}
                            alt={artist.name}
                            className="w-full h-[500px] object-cover object-center grayscale transition-transform duration-500 ease-in-out group-hover:scale-105"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"></div>

                        {/* Name + Icons */}
                        <div className="absolute inset-0 flex flex-col justify-end p-6">
                            <p className="text-white text-2xl font-bold text-center opacity-0 translate-y-2 transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:translate-y-0">
                                {artist.name}
                            </p>

                            {/* Social Icons */}
                            <div className="absolute top-4 right-4 flex flex-col space-y-3 opacity-0 translate-y-2 transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:translate-y-0">
                                {/* Instagram */}
                                <a
                                    className="border border-white text-white rounded-full p-2 hover:bg-white hover:text-black transition-colors"
                                    href="#"
                                >
                                    <svg
                                        className="h-5 w-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664 4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281-.073-1.689-.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"></path>
                                    </svg>
                                </a>

                                {/* X */}
                                <a
                                    className="border border-white text-white rounded-full p-2 hover:bg-white hover:text-black transition-colors"
                                    href="#"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className="h-5 w-5"
                                        fill="currentColor"
                                    >
                                        <path d="M17.751 3h3.067l-6.7 7.625L22 21h-6.172l-4.833-6.293L5.464 21h-3.07l7.167-8.155L2 3h6.328l4.37 5.752zm-1.076 16.172h1.7L7.404 4.732H5.58z"></path>
                                    </svg>
                                </a>

                                {/* Facebook */}
                                <a
                                    className="border border-white text-white rounded-full p-2 hover:bg-white hover:text-black transition-colors"
                                    href="#"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className="h-5 w-5"
                                        fill="currentColor"
                                    >
                                        <path d="M9.602 21.026v-7.274H6.818a.545.545 0 0 1-.545-.545V10.33a.545.545 0 0 1 .545-.545h2.773V7a4.547 4.547 0 0 1 4.86-4.989h2.32a.556.556 0 0 1 .557.546v2.436a.557.557 0 0 1-.557.545h-1.45c-1.566 0-1.867.742-1.867 1.833v2.413h3.723a.533.533 0 0 1 .546.603l-.337 2.888a.545.545 0 0 1-.545.476h-3.364v7.274a.962.962 0 0 1-.975.974h-1.937a.961.961 0 0 1-.963-.974"></path>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ArtistGrid;
