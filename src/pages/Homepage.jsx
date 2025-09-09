import AboutUs from "../components/AboutUs.jsx";
import CTA from "../components/CTA.jsx";
import Gallery from "../components/Gallery.jsx";
import Header from "../components/Header.jsx";
import Hero from "../components/Hero.jsx";
import ClientTestimonials from "../components/Testimonial.jsx";
import Footer from "../components/Footer.jsx";
import OurArtists from "../components/OurArtists.jsx";

const Homepage = () => {
    return (
        <div className="">
            <Hero />
            <AboutUs />
            <OurArtists />
            <Gallery />
            <ClientTestimonials />
            <CTA />
        </div>
    );
};
export default Homepage;
