import { useParams } from "react-router-dom";
import { artistsData } from "../data/artistsData";
import { ChevronDown } from "lucide-react";

const ArtistPortfolio = () => {
    const { id } = useParams();
    const artist = artistsData.find((artist) => artist.id === id);

    return (
        <main className="flex-1">
            <section className="py-16 md:py-24 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
                        {artist.name}
                    </h1>
                    <p className="mt-4 text-lg md:text-xl text-[#b89d9d]">
                        {artist.intro}
                    </p>
                </div>
            </section>
            <section className="container mx-auto px-4 pb-16 md:pb-24">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="w-full">
                        <img
                            alt={`Portrait of ${artist.name}`}
                            className="rounded-lg object-cover w-full h-full grayscale"
                            src={artist.img}
                        />
                    </div>
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <div className="flex flex-col border-b border-white/10 pb-4">
                                <span className="text-sm text-[#b89d9d]">
                                    Alias
                                </span>
                                <p className="text-white">{artist.alias}</p>
                            </div>
                            <div className="flex flex-col border-b border-white/10 pb-4">
                                <span className="text-sm text-[#b89d9d]">
                                    Booking
                                </span>
                                <a
                                    className="text-white hover:text-[var(--primary-color)] transition-colors"
                                    href={artist.booking}
                                    target="_blank"
                                >
                                    {artist.booking}
                                </a>
                            </div>
                            <div className="flex flex-col border-b border-white/10 pb-4">
                                <span className="text-sm text-[#b89d9d]">
                                    Contact
                                </span>
                                <a
                                    className="text-white hover:text-[var(--primary-color)] transition-colors"
                                    href={`mailto:${artist.contact}`}
                                >
                                    {artist.contact}
                                </a>
                            </div>
                            <div className="flex flex-col border-b border-white/10 pb-4">
                                <span className="text-sm text-[#b89d9d]">
                                    Tattooing since
                                </span>
                                <p className="text-white">{artist.since}</p>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm text-[#b89d9d]">
                                    Tattoo powers
                                </span>
                                <p className="text-white">
                                    {artist.speciality}
                                </p>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4">
                                Bio
                            </h3>
                            <p className="text-white/80 leading-relaxed">
                                {artist.bio}
                            </p>
                        </div>
                        <a
                            className="inline-flex items-center justify-center gap-2 rounded-md h-12 px-6 border-2 border-primary-color text-primary-color hover:bg-primary-color hover:text-white transition-colors font-bold tracking-wide"
                            href={artist.instagram}
                        >
                            <span>Follow JO on Instagram</span>
                            <svg
                                fill="none"
                                height="20"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                viewBox="0 0 24 24"
                                width="20"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <rect
                                    height="20"
                                    rx="5"
                                    ry="5"
                                    width="20"
                                    x="2"
                                    y="2"
                                ></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line
                                    x1="17.5"
                                    x2="17.51"
                                    y1="6.5"
                                    y2="6.5"
                                ></line>
                            </svg>
                        </a>
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-24 bg-[#181111]">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-8 text-center">
                        Portfolio
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {artist?.portifolio.map((imgUrl, index) => (
                            <div
                                className="overflow-hidden rounded-lg"
                                key={index}
                            >
                                <div
                                    className="w-full bg-center bg-no-repeat aspect-square bg-cover hover-zoom"
                                    style={{
                                        backgroundImage: `url("${imgUrl}")`,
                                    }}
                                ></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-12 text-center">
                        Client Testimonials
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {artist.testimonials.map((testimonial, index) => (
                            <div
                                className="bg-[#181111] p-8 rounded-lg flex flex-col items-center text-center"
                                key={index}
                            >
                                <img
                                    alt="Client photo"
                                    className="w-24 h-24 rounded-full object-cover mb-4"
                                    src={testimonial.photoUrl}
                                />
                                <blockquote className="text-white/80 italic leading-relaxed">
                                    "Joanne's work is exceptional. The detail
                                    and precision in my tattoo are beyond what I
                                    expected."
                                </blockquote>
                                <p className="mt-4 text-white font-bold">
                                    - Alex Johnson
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#111111] py-16 sm:py-24">
                <div className="container mx-auto px-4">
                    <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">
                        Jo's FAQ
                    </h2>
                    <div className="mx-auto max-w-3xl">
                        <div className="space-y-4">
                            <details className="group rounded-lg border border-solid border-white/20 bg-black/20">
                                <summary className="flex cursor-pointer list-none items-center justify-between p-4">
                                    <h3 className="text-lg font-medium">
                                        What is your booking process?
                                    </h3>
                                    <span className="material-symbols-outlined transform transition-transform duration-300 group-open:rotate-180">
                                        {" "}
                                        <ChevronDown />{" "}
                                    </span>
                                </summary>
                                <div className="p-4 pt-0">
                                    <p className="text-gray-300">
                                        To book a session with me, please fill
                                        out the booking form on the website with
                                        your design ideas, placement, and
                                        preferred dates. I'll review your
                                        request and get back to you within a few
                                        days to discuss the details and schedule
                                        a consultation if needed.
                                    </p>
                                </div>
                            </details>
                            <details className="group rounded-lg border border-solid border-white/20 bg-black/20">
                                <summary className="flex cursor-pointer list-none items-center justify-between p-4">
                                    <h3 className="text-lg font-medium">
                                        How much do you charge for a tattoo?
                                    </h3>
                                    <span className="material-symbols-outlined transform transition-transform duration-300 group-open:rotate-180">
                                        {" "}
                                        expand_more{" "}
                                    </span>
                                </summary>
                                <div className="p-4 pt-0">
                                    <p className="text-gray-300">
                                        My rates vary depending on the size,
                                        complexity, and placement of the tattoo.
                                        I can provide a price estimate after
                                        we've had a consultation and finalized
                                        the design. A non-refundable deposit is
                                        required to secure your appointment.
                                    </p>
                                </div>
                            </details>
                            <details className="group rounded-lg border border-solid border-white/20 bg-black/20">
                                <summary className="flex cursor-pointer list-none items-center justify-between p-4">
                                    <h3 className="text-lg font-medium">
                                        Do you do cover-up tattoos?
                                    </h3>
                                    <span className="material-symbols-outlined transform transition-transform duration-300 group-open:rotate-180">
                                        {" "}
                                        expand_more{" "}
                                    </span>
                                </summary>
                                <div className="p-4 pt-0">
                                    <p className="text-gray-300">
                                        Yes, I do take on cover-up projects.
                                        However, it depends on the existing
                                        tattoo. Please send me a clear photo of
                                        your current tattoo when you submit your
                                        booking request, and we can discuss the
                                        possibilities.
                                    </p>
                                </div>
                            </details>
                            <details className="group rounded-lg border border-solid border-white/20 bg-black/20">
                                <summary className="flex cursor-pointer list-none items-center justify-between p-4">
                                    <h3 className="text-lg font-medium">
                                        What is your preferred tattoo style?
                                    </h3>
                                    <span className="material-symbols-outlined transform transition-transform duration-300 group-open:rotate-180">
                                        {" "}
                                        expand_more{" "}
                                    </span>
                                </summary>
                                <div className="p-4 pt-0">
                                    <p className="text-gray-300">
                                        While I specialize in fine line and
                                        blackwork, I'm always open to exploring
                                        different styles and creating unique
                                        custom designs. I love collaborating
                                        with clients to bring their vision to
                                        life, so don't hesitate to share your
                                        ideas with me.
                                    </p>
                                </div>
                            </details>
                        </div>
                        <div className="mt-12 rounded-lg border border-solid border-white/20 bg-black/20 p-8">
                            <h3 className="text-center text-2xl font-bold">
                                Still have questions?
                            </h3>
                            <p className="mt-2 text-center text-gray-400">
                                If you couldn't find the answer to your
                                question, feel free to contact me directly.
                            </p>
                            <form className="mt-8 space-y-6">
                                <div>
                                    <label className="sr-only" htmlFor="name">
                                        Name
                                    </label>
                                    <input
                                        className="w-full rounded-md border-white/20 bg-white/10 p-3 text-white placeholder-gray-400 focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]"
                                        id="name"
                                        placeholder="Your Name"
                                        type="text"
                                    />
                                </div>
                                <div>
                                    <label className="sr-only" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        className="w-full rounded-md border-white/20 bg-white/10 p-3 text-white placeholder-gray-400 focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]"
                                        id="email"
                                        placeholder="Your Email"
                                        type="email"
                                    />
                                </div>
                                <div>
                                    <label
                                        className="sr-only"
                                        htmlFor="message"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        className="w-full rounded-md border-white/20 bg-white/10 p-3 text-white placeholder-gray-400 focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]"
                                        id="message"
                                        placeholder="Your Question"
                                        rows="4"
                                    ></textarea>
                                </div>
                                <button
                                    className="w-full flex min-w-[100px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-6 bg-[var(--primary-color)] text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform hover:scale-105"
                                    type="submit"
                                >
                                    <span className="truncate">
                                        Submit Inquiry
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[var(--primary-color)]">
                <div className="container mx-auto px-4 py-16 text-center">
                    <h2 className="text-4xl font-extrabold text-white tracking-tight">
                        Ready to get inked by JO?
                    </h2>
                    <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
                        Schedule your consultation today and bring your tattoo
                        vision to life.
                    </p>
                    <a
                        className="mt-8 inline-block rounded-md bg-white text-[var(--primary-color)] px-8 py-3 text-base font-bold hover:bg-gray-200 transition-colors"
                        href={artist.booking}
                        target="_blank"
                    >
                        Book Appointment
                    </a>
                </div>
            </section>
        </main>
    );
};
export default ArtistPortfolio;
