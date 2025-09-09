import React, { useState } from "react";
import { Link } from "react-router-dom";

// Artist card
const ArtistCard = ({ img, name, speciality, desc }) => (
    <div className="group flex flex-col gap-4">
        <div className="relative w-full overflow-hidden rounded-lg aspect-[3/4]">
            <div
                className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${img})` }}
            />
        </div>
        <div className="text-center flex flex-col flex-grow">
            <p className="text-lg font-bold text-white">{name}</p>
            <p className="text-[#b89d9d] text-sm">{speciality}</p>
            <p className="text-sm text-gray-400 mt-2 mb-3 flex-grow">{desc}</p>
            <div className="flex flex-col gap-2">
                <Link
                    to={`/artists/${name.replace(" ", "-").toLowerCase()}`}
                    className="w-full rounded-md h-10 px-4 bg-transparent border border-[#ea2a2a] text-[#ea2a2a] text-sm font-bold hover:bg-[#ea2a2a] hover:text-white transition-colors"
                >
                    View Portfolio
                </Link>
                <button className="w-full rounded-md h-10 px-4 bg-[#ea2a2a] text-white text-sm font-bold hover:bg-red-700 transition-colors">
                    Book Now
                </button>
            </div>
        </div>
    </div>
);

// Work card
const WorkCard = ({ img, label }) => (
    <div className="flex-shrink-0 w-64 md:w-80 group">
        <div className="relative overflow-hidden rounded-lg">
            <div
                className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${img})` }}
            />
        </div>
        <p className="mt-4 text-base font-medium text-center text-white">
            {label}
        </p>
    </div>
);

// Categories
const categories = [
    "All",
    "Japanese",
    "Blackwork",
    "Realism",
    "Linework",
    "Traditional",
    "Neo-Traditional",
    "Geometric",
    "Color",
];

// Artists data
const artists = [
    {
        name: "Ethan Carter",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_Hr_W4scCOpOJ7QMZLF3sO51OJZp9URU0QY_ZE_BGfVRbLb8jfdY5NTewLVCv152ktkEDHsyleOEB_1gnLNQ2vgkV1kkcZk9Q1DcN3wQMaHcuNR1XBbT4mj9UaMfFy7cmyNk7Zsd-dpi_URXKos2wiAI4SDTMxM0TlsJM3NF5sbL4Nz31jUs-J1OUJy5_9n6gxvMeZTlVGU6blKNDvNViIiCrOlZPSGOWoYLRzeoZK7Oc7SbJFUr2gLZ1mXSjTXT6UJJ4hH8BaJPr",
        speciality: "Japanese",
        desc: " With over a decade of experience, Ethan is a master of bold lines and timeless designs. His passion for tattoo history infuses every piece with authenticity and a classic feel.",
    },
    {
        // name: "Olivia Bennett",
        name: "Joanne Martian",
        speciality: "Blackwork",
        desc: "Joanne's intricate blackwork and dotwork tattoos are a testament to her precision and artistry.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYfSUWpjqjAiffmbXOQtnDcm23Cvbbw4jvZ7OeMlkqaljQ4imq8_kMvZOfEM9k5jByjNwsYbvvc-M4oxgLDreJbIHovm4eLqe8ioOB00RVROyasl9hRwV8s3BdEO4sNglA_pSaVwUOlSJnbY1-Fr6qOVme8b1XLluDFSS_ygG5tM9iO_R-T-2NCBLoirGfnCtAFNV3RPmY_OgktF0co9KeLQu0Ajmrs41JMvdyF6oOC39T2AiFUrOMs2PJ8NbtNLNdfDHDMruoiW6q",
        category: "Blackwork",
    },
    {
        name: "Noah Thompson",
        speciality: "Realism",
        desc: "Noah's hyper-realistic tattoos capture life with stunning detail, from portraits to wildlife.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCY1W7cuV785zSgNH3qZVCowvy1zIHOLDQVuMZtEOnzSXVXEoKslV0RBQXVI_rFzHqpdEw-hf008z7Lr7vLNfWyLUXo37mQH5QzzsOCxK9GtR1KVtcm4sJkkkGT1uMh0y5FkrAdO-HhCCDTk5uwhpkzZEJVd0OWtPM7xCungrK5KbEWnXStCpdODMk-mw88oT7PMoBQ6R0r5QBVeqJS3XzzA3RcYo0_h_xf7Gxi2N0nHTvh8grp_elm-R1OWxrOBxcm9qrX_dN3K23I",
        category: "Realism",
    },
    {
        name: "Sophia Davis",
        speciality: "Linework",
        desc: "Sophia's delicate linework and minimalist designs are both elegant and impactful.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJya1gELnwc2uFfSSw3xksn8a1jum7ckpF_qpZO2yimke2dQ9hpAh3ynOfhRk_D31eblJxwq1DsbSeMP_8A24Q6RN7aLxGuJwn5v_fyVDVBiF5U63eNkJUepzJp-kIiIZuYQVy4DEYz-zPTSB-7-VYepXHZXmX-rZDKHF4bVHm2aVaxsLs8h5pgTi7pU0u6kqIcEkHZVT5rC95-klNiAlCAEs4jwHrgoplyijqyu1WoPFCyv7cnYG9TRXQec4LrMsyhWmM-2XFQMsV",
        category: "Linework",
    },
    {
        name: "Liam Walker",
        speciality: "Japanese",
        desc: "Liam creates powerful Japanese-inspired tattoos with bold lines and vibrant colors.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDroHwpYbiyUKB_8qXnBp5m9Qno2_ARGoqW2sUI2TOa7kRrYQTusVtsU-BTNvVK7MrQk9eT_olFdnCZkl_zkfRL86cwhTAbFvf2IP5IchzBoRYJqP7f_K0vnftvn1Zia62o_Y-phV7jyCkcQJAHfbnaBamrfpXSj6nTrnAchXdylt6-s6vBcPADtJLSFhTWndTjq8NOjpmA072c9hRShHAXTvJ_TSJZHZDA_nwt9wJuAbR_fye99W83_atkT8bR6XMHjgkqjVmcrzw4",
        category: "Japanese",
    },
    {
        name: "Ava Harper",
        speciality: "Neo-Traditional",
        desc: "Ava blends bold outlines with rich colors to create stunning neo-traditional designs.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1jDoga1fXMt8WqWUZdTnUdy80XyGdfldefnZ8tUNL_T9qHWmdxr-GSuthCY8gDnQ_osPVb5APt9EH_yyaw7CF55Elu6qeoGSaiF4N5zdg1aELFzscaA_mHa0WNnpVM7ZkkeBivrsBtyZLisTYHYc8NgZ-ZNTq2h_ZBP1KynWuUT61sWOY-kLeS8FyBZEOVOKNdYlqaZXvcpj5I7mJrSzqz5SLBg-XwGn9iq71H4ElIo0ufillNSh7QCCv_3c_X1pX7-VdYz7Um0-t",
        category: "Neo-Traditional",
    },
    {
        name: "Caleb Foster",
        speciality: "Geometric",
        desc: "Caleb’s geometric tattoos are bold, abstract, and mathematically precise.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLkk1PznLHhlWGhH5D2jEfaMFC8o7tAG04RBdO21pHpw-xHn7k06FhZjMh-FOF2jj1cP5QzV5gmUdfO_peCuD-oZY0EW_dw6n_oIG7xjL1Clo0OcFJdL8SDxO-4T6BHLZUmfZCRCWYo35uizaCOtIexnZalevJ1JCWzusG2HI4X8Cx2YCKzVP7K_8dn7jT_BWXZmimtV_wNZw5qMQ45RitUKACJY0xDoOwoL5KAhtpGqi2ERfCFv0e03GaPwDLPKSZNP2IkSkfVUDq",
        category: "Geometric",
    },
    {
        name: "Isabella Hayes",
        speciality: "Color",
        desc: "Isabella specializes in vibrant, colorful tattoos with a painterly style.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-vuVjtz9Q2TKiEFLRkBpBXWxRsdtozItZv2dPFTN8kASNOh1BMJIEWbyRrzmk5aWf0DDEoem9nG392EddBE-DlIYWsCAE3_Zesl0Kfvkm3lGF8gU22F6lGXttbqm0ziDAlRhXujeBw6dewRSjXO8VLfMCguSftvxp6a1bZbQ4Az2tLY1W4bVU0EKgC4UaI6Oo_oRT6TyZS_8qFWdklLbo_xJ_z4llH-_aRUre6EBpMTnBKWs78UijZuElsqApmUB6yTtR3wmfknI1",
        category: "Color",
    },
];

// Works data
const works = [
    {
        label: "Japanese Tattoo",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6QnLjN-qh_8BHEiBGSkR8ZdXunZCelu4CrfJope10ugTJn3lLSGc2X07wtD1X2YmrthXgZE-CyR3R0RY4MuTiTkF7-pH3K36uPcJDKLBYI9O8EEKhj-08-hCmIoa3IpMa3g3IVwulQmrQ9f3ZiGN-44I-GOXjDbUvLCLRaZz9kHtQo0CIWXLwfbmtyavHRVFex4mngaIqTp99VaQ8PUSEsQ368Cx8QvWqiKXk6p_QYNBUS3RDfslGr7N6BKsm-_riYhAOVeSAd3KC",
    },
    {
        label: "Blackwork Tattoo",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCy6eRWz85TD-IuaZGC4mZwHcESQodp5wefUfWAofNMPc2Q4Lz7u4aDtfEf7QQHD3SVvQdOkKq1E7HRLR1DnCL9EyBmB8d8DDeZw6k6EZag7yS35hxICKEUSTxIAwmQzNhR1iz2b9dZObdho-ThgwYFg7l6bgwtUuGGsk9AMX3R9Upn06G9jArNuV_QV-95CogYRicyjWpbx1-oWPbN0PJRdD1BI-Zv2Vb4ZhSGJsv0qS-t3dsjdrmWxdNLZ97gfGQa0DGHmwDOyG74",
    },
    {
        label: "Realism Tattoo",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDf0TTg-A0tFhYeqC2oFTBEOoSiUR5D4fY7jeYjtXKMkLa3Gg3Qy_dodXQk-7p7CZGwx5W11TBHoTocL4rxK3kEQJwxNOUmikvLyy76s9hGo4rlcCLlL1LUxEQov5hRQedphBKS_y5otWXFLChQ72E4IM56hR5TjCPcyb_gonNJfT7r8y6ltSVQuQQ3rvJLppUSj2RxvV1UPBowxkFBh58kPJCbuJMaM9iz6OEISTZMCXRFQfb44Y6jofxE-gygk3-P0kbLDBlEsy1j",
    },
    {
        label: "Linework Tattoo",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqN9FheL_nH5Okj2jbn854rbJlMdeOCvbodcHOgmbwvwvPe3jn3eZPscj8KRg7v8eblbz6NTFtutA-VqcxRVXwYQCUcJu4-vSxmjhEWvFWavZEUIjfbmmbgLZQe_i2bErXzdmlJvcdTf3u4-h61Z6iybN8tU4o7M8B7N1y3Cc1IWAeziHkVLLIaNvUl8okGqqOMqIZQuXjYlrDu2WcXBWjS-W7mQD0OquAwdykCPLebBo2E7lHJj-hGUQYOTL1y-xeqC8IcOSHyr8n",
    },
    {
        label: "Traditional Tattoo",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5PDXBSkLOy10EQnuyfK9oxHPFx7lVCFXBb_G-YPZSioFjyXZzLbSbKhlt6pdkZgji6_pFyKN_1PNwmvIwstG9jxwmhR2Vm1eDbxdIA_D1ftX29s6HD6PenwSzt03QLNqUoxCdlJ0xywb7ZTCNdZm0HpIG72X7Le4infNXjAoZsoFVdbEsX5TwexxVU9ARTdcFBUIpH7MD6qvQpODPCVheLEoVDrZbCAv56gkcNHd8zwueZZHQL9MLjeuNh3wmgMRGgFGYl6LdDbfm",
    },
    {
        label: "Neo-Traditional Tattoo",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhCrnvwVGa0i4xCAYpwY1t0fLv36oMVs8zk0teZ22O3El27pqRkvLmzkn8lELdotzVTxBQnY0B-euOcoceZMg45y8dbtHdAoo1xZ5Em4sRRgCFVkEwspPXmspiDVx4Mt6EdsFdBAhDLOKRNkfuKmfwLxCiZf_GmeUFvZZcR7cWKpvOaYMDvz7lRI7QsTTLs1NQgq0YinHzmVPK_awynqtt3OKm-tm01UAjkulkxQFspP2bsT3WJw0se-NSDd9U0egOe-jx3MZRtU2C",
    },
];

const Artists = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredArtists =
        activeCategory === "All"
            ? artists
            : artists.filter((a) => a.category === activeCategory);

    return (
        <main className="flex-1">
            {/* Hero */}
            <section
                className="relative flex min-h-[70vh] items-center justify-center bg-cover bg-center bg-no-repeat py-20"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(17, 17, 17, 0.8) 0%, rgba(17, 17, 17, 1) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCAB-X6Ay9Sj2Ut6Ujn9BZ8qB_Scu_n0pg2NDW4zX-cyl9R9IQL-10pLeeb2-hF6FsV1Qym8oIEMucrWfJ9BHLrQAGGB2Uot7NZRplIm0C6558QD838th0SXWBpr3DUtHjs1ckCwhXxWNICsVlG6jCsH7FQ527QAhaDHIjXfptZjFZzXR05rA1r88IsIWu7r0RwI6-EzLaN3XuiHFACmn5hthd0qoQyVoUkJ7ikMEOH6AAwWAZVgJQ2A5k2URi7Z11ywSfNO78Lh14u")',
                }}
            >
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-extrabold leading-tight tracking-tighter md:text-7xl text-white">
                        MEET OUR ARTISTS
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
                        Our team of skilled tattoo artists brings a diverse
                        range of styles and expertise to every design. Explore
                        their portfolios and find the perfect artist to bring
                        your vision to life.
                    </p>
                    <button className="mt-8 inline-flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-6 bg-primary-color text-white text-base font-bold leading-normal tracking-wide transition-transform hover:scale-105">
                        <span className="truncate">Book Now</span>
                    </button>
                </div>
            </section>

            <div className="px-4 sm:px-6 lg:px-8 xl:px-20 2xl:px-40 sm:py-24 py-16">
                {/* Categories */}
                <div className="flex flex-wrap justify-center gap-3 py-10">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`h-10 px-4 rounded-full text-sm font-medium transition-colors ${
                                activeCategory === cat
                                    ? "bg-[#ea2a2a] text-white"
                                    : "bg-[#382929] text-white hover:bg-[#ea2a2a]"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Artists Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                    {filteredArtists.map((artist, i) => (
                        <ArtistCard key={i} {...artist} />
                    ))}
                </div>
            </div>
            {/* </div> */}

            {/* Recent Work */}
            <div className="py-16 sm:py-24">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-center mb-12 text-white">
                    RECENT WORK
                </h2>
                <div className="flex overflow-x-auto no-scrollbar py-4">
                    <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                        {/* <div className="flex flex-nowrap gap-6 lg:gap-8 px-4 sm:px-6 lg:px-8 xl:px-20 2xl:px-40"> */}
                        {works.map((work, i) => (
                            <WorkCard key={i} {...work} />
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="px-4 sm:px-6 lg:px-8 xl:px-20 2xl:px-40 py-16 sm:py-24">
                <div className="bg-[#1f1616]/80 rounded-xl flex flex-col items-center justify-center text-center p-10 sm:p-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter max-w-2xl text-white">
                        Find the artist who matches your vision
                    </h2>
                    <button className="mt-8 min-w-[120px] max-w-[480px] h-12 px-6 rounded-md bg-[#ea2a2a] text-white text-base font-bold hover:bg-red-700 transition-colors">
                        Book Now
                    </button>
                </div>
            </div>
        </main>
    );
};

export default Artists;
