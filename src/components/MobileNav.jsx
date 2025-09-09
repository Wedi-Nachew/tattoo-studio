import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const MobileNav = ({ isOpen, onClose }) => {
    const drawerRef = useRef(null);

    // Close on ESC key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleEsc);
        return () => document.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    // Focus trap inside drawer
    useEffect(() => {
        if (isOpen && drawerRef.current) {
            drawerRef.current.focus();
        }
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        className="fixed inset-0 z-30 bg-black/60"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Drawer */}
                    <motion.aside
                        ref={drawerRef}
                        tabIndex="-1"
                        role="dialog"
                        aria-modal="true"
                        className="fixed inset-y-0 right-0 z-40 w-[85%] max-w-sm bg-[#181111] shadow-2xl flex flex-col"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-end p-4 border-b border-gray-800">
                            <button
                                onClick={onClose}
                                aria-label="Close menu"
                                className="rounded-lg p-2 text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 focus:ring-offset-[#181111]"
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        {/* Nav links */}
                        <div className="flex-grow overflow-y-auto">
                            <nav className="flex flex-col space-y-1 p-4">
                                <a
                                    className="block w-full rounded-lg bg-[var(--primary-color)] px-4 py-3 text-center text-base font-bold text-white hover:bg-red-700 transition-colors"
                                    href="#"
                                >
                                    Book Now
                                </a>
                                <a
                                    className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
                                    href="#"
                                >
                                    Gallery
                                </a>
                                <details className="group">
                                    <summary className="flex cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white list-none">
                                        <span>Artists</span>
                                        <span className="transition-transform group-open:rotate-180">
                                            ⌄
                                        </span>
                                    </summary>
                                    <div className="mt-2 space-y-2 pl-8">
                                        <a
                                            className="flex items-center gap-3 rounded-lg p-2 text-gray-400 hover:bg-gray-700 hover:text-white"
                                            href="#"
                                        >
                                            <img
                                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMYMvTAriFLRlALnIclMd2O-qnta2Me_0ZVaaIRhyfQJVPuvqY0YuphpuGn3cLItHAxbkOGQA34X6fqwSDgAIQpeNb2LH0ZGD60ipz7JfFbOvLvPSlt1oB21e4IQ2ydbg3FNzI9Kp1i3viJXn3K0x_DP8KnaUOTiZn9T4u5P9LWM8eHbakFAjytvhnS03nsOUggZMOU_Ac-svDqE1C2tnkWUAwgT90xOBe9aeXImkDbj9xCj3ykBpwqoaVINoD8dNYS4IF3iZUVh8B"
                                                alt="Artist 1"
                                                className="h-8 w-8 rounded-full object-cover"
                                            />
                                            <div>
                                                <p className="font-medium text-white">
                                                    Alex 'Inkwell' Chen
                                                </p>
                                                <p className="text-sm text-gray-400">
                                                    Realism, Black & Grey
                                                </p>
                                            </div>
                                        </a>
                                    </div>
                                </details>
                                <a
                                    className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
                                    href="#"
                                >
                                    Studio
                                </a>
                                <a
                                    className="block rounded-lg px-4 py-3 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
                                    href="#"
                                >
                                    Contact
                                </a>
                            </nav>
                        </div>

                        {/* Footer */}
                        <div className="border-t border-gray-800 p-4 space-y-4">
                            <div>
                                <p className="text-sm font-semibold text-gray-400">
                                    info@eternaltattoo.com
                                </p>
                                <p className="text-sm font-semibold text-gray-400">
                                    +1-555-123-4567
                                </p>
                                <p className="mt-2 text-sm text-gray-500">
                                    123 Main Street, Anytown, USA
                                </p>
                            </div>
                            <div className="flex justify-start">
                                <a
                                    className="text-gray-400 hover:text-white"
                                    href="#"
                                >
                                    <svg
                                        aria-hidden="true"
                                        className="h-6 w-6"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12.315 2c-4.42 0-8 3.58-8 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zM12 20c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6zm0-10c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4zm5.5-1.5c-.828 0-1.5.672-1.5 1.5s.672 1.5 1.5 1.5 1.5-.672 1.5-1.5-.672-1.5-1.5-1.5zM12 16c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm0-6c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2z" />
                                    </svg>
                                    <span className="sr-only">Instagram</span>
                                </a>
                            </div>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
};

export default MobileNav;
