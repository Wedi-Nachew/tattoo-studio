import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail, MapPin } from "lucide-react";

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isArtistsDropdownOpen, setIsArtistsDropdownOpen] = useState(false);
    const [isMobileArtistsOpen, setIsMobileArtistsOpen] = useState(false);

    // Get current location from React Router
    const location = useLocation();
    const navigate = useNavigate();
    const activePath = location.pathname;

    // Close mobile menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                isMobileMenuOpen &&
                !event.target.closest(".mobile-menu") &&
                !event.target.closest(".hamburger-btn")
            ) {
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMobileMenuOpen]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }

        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMobileMenuOpen]);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsMobileArtistsOpen(false);
    }, [location.pathname]);

    const artistsLinks = [
        { name: "Mike Rodriguez", path: "/artists/mike-rodriguez" },
        { name: "Sarah Chen", path: "/artists/sarah-chen" },
        { name: "Alex Turner", path: "/artists/alex-turner" },
        { name: "Maria Santos", path: "/artists/maria-santos" },
    ];

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
        setIsMobileArtistsOpen(false);
    };

    const handleMobileNavClick = () => {
        closeMobileMenu();
    };

    // Check if any artist page is active
    const isArtistPageActive = () => {
        return (
            activePath === "/artists" ||
            artistsLinks.some((artist) => artist.path === activePath)
        );
    };

    return (
        <>
            <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        className="flex items-center gap-3 text-white z-50"
                        to="/"
                    >
                        <svg
                            className="h-8 w-8 text-red-600"
                            fill="none"
                            viewBox="0 0 48 48"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z"
                                fill="currentColor"
                            />
                            <path
                                clipRule="evenodd"
                                d="M39.998 12.236C39.9944 12.2537 39.9875 12.2845 39.9748 12.3294C39.9436 12.4399 39.8949 12.5741 39.8346 12.7175C39.8168 12.7597 39.7989 12.8007 39.7813 12.8398C38.5103 13.7113 35.9788 14.9393 33.7095 15.4811C30.9875 16.131 27.6413 16.5217 24 16.5217C20.3587 16.5217 17.0125 16.131 14.2905 15.4811C12.0012 14.9346 9.44505 13.6897 8.18538 12.8168C8.17384 12.7925 8.16216 12.767 8.15052 12.7408C8.09919 12.6249 8.05721 12.5114 8.02977 12.411C8.00356 12.3152 8.00039 12.2667 8.00004 12.2612C8.00004 12.261 8 12.2607 8.00004 12.2612C8.00004 12.2359 8.0104 11.9233 8.68485 11.3686C9.34546 10.8254 10.4222 10.2469 11.9291 9.72276C14.9242 8.68098 19.1919 8 24 8C28.8081 8 33.0758 8.68098 36.0709 9.72276C37.5778 10.2469 38.6545 10.8254 39.3151 11.3686C39.9006 11.8501 39.9857 12.1489 39.998 12.236ZM4.95178 15.2312L21.4543 41.6973C22.6288 43.5809 25.3712 43.5809 26.5457 41.6973L43.0534 15.223C43.0709 15.1948 43.0878 15.1662 43.104 15.1371L41.3563 14.1648C43.104 15.1371 43.1038 15.1374 43.104 15.1371L43.1051 15.135L43.1065 15.1325L43.1101 15.1261L43.1199 15.1082C43.1276 15.094 43.1377 15.0754 43.1497 15.0527C43.1738 15.0075 43.2062 14.9455 43.244 14.8701C43.319 14.7208 43.4196 14.511 43.5217 14.2683C43.6901 13.8679 44 13.0689 44 12.2609C44 10.5573 43.003 9.22254 41.8558 8.2791C40.6947 7.32427 39.1354 6.55361 37.385 5.94477C33.8654 4.72057 29.133 4 24 4C18.867 4 14.1346 4.72057 10.615 5.94478C8.86463 6.55361 7.30529 7.32428 6.14419 8.27911C4.99695 9.22255 3.99999 10.5573 3.99999 12.2609C3.99999 13.1275 4.29264 13.9078 4.49321 14.3607C4.60375 14.6102 4.71348 14.8196 4.79687 14.9689C4.83898 15.0444 4.87547 15.1065 4.9035 15.1529C4.91754 15.1762 4.92954 15.1957 4.93916 15.2111L4.94662 15.223L4.95178 15.2312ZM35.9868 18.996L24 38.22L12.0131 18.996C12.4661 19.1391 12.9179 19.2658 13.3617 19.3718C16.4281 20.1039 20.0901 20.5217 24 20.5217C27.9099 20.5217 31.5719 20.1039 34.6383 19.3718C35.082 19.2658 35.5339 19.1391 35.9868 18.996Z"
                                fill="currentColor"
                                fillRule="evenodd"
                            />
                        </svg>
                        <h1 className="text-2xl font-bold tracking-tighter">
                            ETERNAL TATTOO
                        </h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8 text-white">
                        <Link
                            className={`text-sm font-medium text-white transition-colors duration-300 relative py-1 ${
                                activePath === "/gallery"
                                    ? "after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-primary-color"
                                    : "after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-primary-color after:transition-all after:duration-300 hover:after:w-full"
                            } `}
                            to="/gallery"
                        >
                            Gallery
                        </Link>

                        {/* Artists Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setIsArtistsDropdownOpen(true)}
                            onMouseLeave={() => setIsArtistsDropdownOpen(false)}
                        >
                            <button
                                className={`flex items-center gap-1 text-sm font-medium text-white transition-colors duration-300 relative py-1 ${
                                    isArtistPageActive()
                                        ? "after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-primary-color"
                                        : "after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-primary-color after:transition-all after:duration-300 hover:after:w-full"
                                } `}
                            >
                                Artists
                                <ChevronDown
                                    className={`h-4 w-4 transition-transform duration-200 ${
                                        isArtistsDropdownOpen
                                            ? "rotate-180"
                                            : ""
                                    }`}
                                />
                            </button>

                            {/* Dropdown Menu */}
                            <div
                                className={`absolute top-full left-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-lg shadow-xl transition-all duration-200 ${
                                    isArtistsDropdownOpen
                                        ? "opacity-100 visible translate-y-0"
                                        : "opacity-0 invisible -translate-y-2"
                                }`}
                            >
                                <div className="py-2">
                                    <Link
                                        to="/artists"
                                        className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                            activePath === "/artists"
                                                ? "text-white bg-red-600"
                                                : "text-gray-300 hover:text-white hover:bg-gray-800"
                                        }`}
                                    >
                                        All Artists
                                    </Link>
                                    <div className="border-t border-gray-700 my-1"></div>
                                    {artistsLinks.map((artist) => (
                                        <Link
                                            key={artist.path}
                                            to={artist.path}
                                            className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                                activePath === artist.path
                                                    ? "text-white bg-red-600"
                                                    : "text-gray-300 hover:text-white hover:bg-gray-800"
                                            }`}
                                        >
                                            {artist.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Link
                            className={`text-sm font-medium text-white transition-colors duration-300 relative py-1 ${
                                activePath === "/gallery"
                                    ? "after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-primary-color"
                                    : "after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-primary-color after:transition-all after:duration-300 hover:after:w-full"
                            } `}
                            to="/studio"
                        >
                            Studio
                        </Link>
                        <Link
                            to="/contact"
                            className={`text-sm font-medium text-white transition-colors duration-300 relative py-1 ${
                                activePath === "/gallery"
                                    ? "after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-primary-color"
                                    : "after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-primary-color after:transition-all after:duration-300 hover:after:w-full"
                            } `}
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* Desktop Book Now Button */}
                    <Link
                        to="/booking"
                        className="hidden lg:inline-flex items-center justify-center rounded-md h-10 px-6 bg-red-600 text-white text-sm font-bold tracking-wide hover:bg-red-700 transition-colors duration-300"
                    >
                        Book Now
                    </Link>

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={toggleMobileMenu}
                        className="lg:hidden hamburger-btn z-50 p-2 text-white hover:text-red-600 transition-colors duration-300"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X size={24} />
                        ) : (
                            <Menu size={24} />
                        )}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ${
                    isMobileMenuOpen
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                }`}
            />

            {/* Mobile Slide-in Menu */}
            <div
                className={`fixed top-0 right-0 h-full w-80 max-w-[90vw] bg-gray-900 z-50 lg:hidden mobile-menu transform transition-transform duration-300 ease-in-out ${
                    isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="flex flex-col h-full pt-20 px-6">
                    {/* Mobile Navigation Links */}
                    <nav className="flex-1 space-y-6">
                        <Link
                            to="/gallery"
                            onClick={handleMobileNavClick}
                            className={`block text-lg font-medium transition-colors duration-300 py-2 ${
                                activePath === "/gallery"
                                    ? "text-red-600"
                                    : "text-white hover:text-red-600"
                            }`}
                        >
                            Gallery
                        </Link>

                        {/* Mobile Artists Accordion */}
                        <div>
                            <button
                                onClick={() =>
                                    setIsMobileArtistsOpen(!isMobileArtistsOpen)
                                }
                                className={`flex items-center justify-between w-full text-lg font-medium transition-colors duration-300 py-2 ${
                                    isArtistPageActive()
                                        ? "text-red-600"
                                        : "text-white hover:text-red-600"
                                }`}
                            >
                                Artists
                                <ChevronDown
                                    className={`h-5 w-5 transition-transform duration-200 ${
                                        isMobileArtistsOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${
                                    isMobileArtistsOpen
                                        ? "max-h-96 opacity-100"
                                        : "max-h-0 opacity-0"
                                }`}
                            >
                                <div className="pl-4 pt-2 space-y-3">
                                    <Link
                                        to="/artists"
                                        onClick={handleMobileNavClick}
                                        className={`block text-sm transition-colors duration-200 ${
                                            activePath === "/artists"
                                                ? "text-red-600"
                                                : "text-gray-300 hover:text-white"
                                        }`}
                                    >
                                        All Artists
                                    </Link>
                                    {artistsLinks.map((artist) => (
                                        <Link
                                            key={artist.path}
                                            to={artist.path}
                                            onClick={handleMobileNavClick}
                                            className={`block text-sm transition-colors duration-200 ${
                                                activePath === artist.path
                                                    ? "text-red-600"
                                                    : "text-gray-300 hover:text-white"
                                            }`}
                                        >
                                            {artist.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Link
                            to="/studio"
                            onClick={handleMobileNavClick}
                            className={`block text-lg font-medium transition-colors duration-300 py-2 ${
                                activePath === "/studio"
                                    ? "text-red-600"
                                    : "text-white hover:text-red-600"
                            }`}
                        >
                            Studio
                        </Link>

                        <Link
                            to="/contact"
                            onClick={handleMobileNavClick}
                            className={`block text-lg font-medium transition-colors duration-300 py-2 ${
                                activePath === "/contact"
                                    ? "text-red-600"
                                    : "text-white hover:text-red-600"
                            }`}
                        >
                            Contact
                        </Link>

                        {/* Mobile Book Now Button */}
                        <Link
                            to="/booking"
                            onClick={handleMobileNavClick}
                            className="inline-flex items-center justify-center rounded-md h-12 px-6 bg-red-600 text-white text-base font-bold tracking-wide hover:bg-red-700 transition-colors duration-300 mt-6"
                        >
                            Book Now
                        </Link>
                    </nav>

                    {/* Footer Contact Information */}
                    <div className="border-t border-gray-700 pt-6 pb-6 space-y-4">
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                            Contact Info
                        </h3>

                        <div className="space-y-3 text-sm text-gray-300">
                            <a
                                href="tel:+15551234567"
                                className="flex items-center gap-3 hover:text-white transition-colors duration-200"
                            >
                                <Phone className="h-4 w-4 text-red-600" />
                                <span>(555) 123-4567</span>
                            </a>

                            <a
                                href="mailto:info@eternaltattoo.com"
                                className="flex items-center gap-3 hover:text-white transition-colors duration-200"
                            >
                                <Mail className="h-4 w-4 text-red-600" />
                                <span>info@eternaltattoo.com</span>
                            </a>

                            <a
                                href="https://maps.google.com/?q=123+Ink+Street,+Tattoo+City,+TC+12345"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-3 hover:text-white transition-colors duration-200"
                            >
                                <MapPin className="h-4 w-4 text-red-600 mt-0.5" />
                                <span>
                                    123 Ink Street
                                    <br />
                                    Tattoo City, TC 12345
                                </span>
                            </a>
                        </div>

                        <div className="pt-4">
                            <p className="text-xs text-gray-400">
                                Mon-Sat: 10am-8pm
                                <br />
                                Sunday: 12pm-6pm
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;

// <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-sm">
//     <div className="container mx-auto px-6 py-4 flex items-center justify-between">
//         <Link className="flex items-center gap-3 text-white" to="/">
//             <svg
//                 className="h-8 w-8 text-primary-color"
//                 fill="none"
//                 viewBox="0 0 48 48"
//                 xmlns="http://www.w3.org/2000/svg"
//             >
//                 <path
//                     d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z"
//                     fill="currentColor"
//                 ></path>
//                 <path
//                     clipRule="evenodd"
//                     d="M39.998 12.236C39.9944 12.2537 39.9875 12.2845 39.9748 12.3294C39.9436 12.4399 39.8949 12.5741 39.8346 12.7175C39.8168 12.7597 39.7989 12.8007 39.7813 12.8398C38.5103 13.7113 35.9788 14.9393 33.7095 15.4811C30.9875 16.131 27.6413 16.5217 24 16.5217C20.3587 16.5217 17.0125 16.131 14.2905 15.4811C12.0012 14.9346 9.44505 13.6897 8.18538 12.8168C8.17384 12.7925 8.16216 12.767 8.15052 12.7408C8.09919 12.6249 8.05721 12.5114 8.02977 12.411C8.00356 12.3152 8.00039 12.2667 8.00004 12.2612C8.00004 12.261 8 12.2607 8.00004 12.2612C8.00004 12.2359 8.0104 11.9233 8.68485 11.3686C9.34546 10.8254 10.4222 10.2469 11.9291 9.72276C14.9242 8.68098 19.1919 8 24 8C28.8081 8 33.0758 8.68098 36.0709 9.72276C37.5778 10.2469 38.6545 10.8254 39.3151 11.3686C39.9006 11.8501 39.9857 12.1489 39.998 12.236ZM4.95178 15.2312L21.4543 41.6973C22.6288 43.5809 25.3712 43.5809 26.5457 41.6973L43.0534 15.223C43.0709 15.1948 43.0878 15.1662 43.104 15.1371L41.3563 14.1648C43.104 15.1371 43.1038 15.1374 43.104 15.1371L43.1051 15.135L43.1065 15.1325L43.1101 15.1261L43.1199 15.1082C43.1276 15.094 43.1377 15.0754 43.1497 15.0527C43.1738 15.0075 43.2062 14.9455 43.244 14.8701C43.319 14.7208 43.4196 14.511 43.5217 14.2683C43.6901 13.8679 44 13.0689 44 12.2609C44 10.5573 43.003 9.22254 41.8558 8.2791C40.6947 7.32427 39.1354 6.55361 37.385 5.94477C33.8654 4.72057 29.133 4 24 4C18.867 4 14.1346 4.72057 10.615 5.94478C8.86463 6.55361 7.30529 7.32428 6.14419 8.27911C4.99695 9.22255 3.99999 10.5573 3.99999 12.2609C3.99999 13.1275 4.29264 13.9078 4.49321 14.3607C4.60375 14.6102 4.71348 14.8196 4.79687 14.9689C4.83898 15.0444 4.87547 15.1065 4.9035 15.1529C4.91754 15.1762 4.92954 15.1957 4.93916 15.2111L4.94662 15.223L4.95178 15.2312ZM35.9868 18.996L24 38.22L12.0131 18.996C12.4661 19.1391 12.9179 19.2658 13.3617 19.3718C16.4281 20.1039 20.0901 20.5217 24 20.5217C27.9099 20.5217 31.5719 20.1039 34.6383 19.3718C35.082 19.2658 35.5339 19.1391 35.9868 18.996Z"
//                     fill="currentColor"
//                     fillRule="evenodd"
//                 ></path>
//             </svg>
//             <h1 className="text-2xl font-bold tracking-tighter">
//                 ETERNAL TATTOO
//             </h1>
//         </Link>
//         <nav className="hidden md:flex items-center gap-8 text-white">
//             <Link
//                 className="text-sm font-medium hover:text-primary-color transition-colors duration-300"
//                 to="/gallery"
//             >
//                 Gallery
//             </Link>
//             <Link
//                 className="text-sm font-medium hover:text-primary-color transition-colors duration-300"
//                 to="/artists"
//             >
//                 Artists
//             </Link>
//             <Link
//                 className="text-sm font-medium hover:text-primary-color transition-colors duration-300"
//                 to="/contact"
//             >
//                 Contact
//             </Link>
//         </nav>
//         <button className="hidden md:inline-flex items-center justify-center rounded-md h-10 px-6 bg-primary-color text-white text-sm font-bold tracking-wide hover:bg-red-700 transition-colors duration-300">
//             Book Now
//         </button>
//     </div>
// </header>
