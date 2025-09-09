import {
    FaInstagram,
    FaFacebookF,
    FaBehance,
    FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="w-full relative py-20 pb-10 md:pb-20">
            <div className="relative z-10">
                <div className="container mx-auto px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white mb-12">
                        <div className="flex flex-col items-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 2048 2048"
                                className=" w-16 h-16 md:w-20 md:h-20 mb-2 stroke-white"
                                strokeWidth="0.005"
                            >
                                <path
                                    fill="#ffffff"
                                    strokeWidth={"0.01"}
                                    d="M740 1077q65 33 117 81t90 108t57 128t20 142H896q0-79-30-149t-83-122t-122-82t-149-31q-79 0-149 30t-122 83t-82 122t-31 149H0q0-73 20-141t57-128t89-108t118-82q-73-54-114-136t-42-173q0-79 30-149t83-122t122-82t149-31q79 0 149 30t122 83t82 122t31 149q0 91-41 173t-115 136zM256 768q0 53 20 99t55 81t81 55t100 21q52 0 99-20t81-55t55-81t21-100q0-52-20-99t-55-81t-82-55t-99-21q-53 0-99 20t-81 55t-55 82t-21 99zm1792-384v128h-896V384h896zm-896 512h896v128h-896V896zm0 512h896v128h-896v-128z"
                                ></path>
                            </svg>
                            <h3 className="text-xl font-medium mb-1 tracking-wider">
                                Contact Information
                            </h3>
                            <p className="text-lg">info@eternaltattoo.com</p>
                            <p className="text-lg">+1 234 567 890</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                className="w-16 h-16 md:w-20 md:h-20 mb-2 stroke-white/50"
                                strokeWidth="0.01"
                            >
                                <path
                                    fill="#ffffff"
                                    strokeWidth={"0.01"}
                                    d="M10 3a5 5 0 0 0-5 5c0 1.128.67 2.444 1.61 3.71c.926 1.246 2.047 2.36 2.818 3.067a.835.835 0 0 0 1.144 0c.77-.708 1.892-1.82 2.818-3.067C14.33 10.444 15 9.128 15 8a5 5 0 0 0-5-5M4 8a6 6 0 1 1 12 0c0 1.468-.843 3.007-1.807 4.306c-.98 1.319-2.152 2.48-2.945 3.207a1.835 1.835 0 0 1-2.496 0c-.793-.727-1.966-1.888-2.945-3.207C4.843 11.007 4 9.468 4 8m6-1.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3M7.5 8a2.5 2.5 0 1 1 5 0a2.5 2.5 0 0 1-5 0m6.92 5.638a23 23 0 0 1-.715.826q.382.108.712.235c.554.213.969.455 1.236.698S16 15.844 16 16s-.08.36-.347.603s-.682.485-1.236.698c-1.106.426-2.667.7-4.417.7s-3.311-.274-4.417-.7c-.554-.213-.969-.455-1.236-.698S4 16.156 4 16s.08-.36.347-.603s.682-.485 1.236-.698a8 8 0 0 1 .712-.235a22 22 0 0 1-.715-.826a9 9 0 0 0-.356.128c-.621.239-1.159.536-1.55.891C3.284 15.012 3 15.466 3 16c0 .535.284.988.674 1.343s.929.652 1.55.892C6.471 18.715 8.16 19 10 19s3.529-.286 4.776-.765c.621-.24 1.159-.537 1.55-.892c.39-.355.674-.808.674-1.343s-.284-.988-.674-1.343s-.929-.652-1.55-.891a9 9 0 0 0-.356-.128"
                                ></path>
                            </svg>
                            <h3 className="text-xl font-medium mb-1 tracking-wider">
                                Location
                            </h3>
                            <p className="text-lg">123 Inkwell Avenue,</p>
                            <p className="text-lg">Tattooville, ST 45678</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 256 256"
                                className="w-16 h-16 md:w-20 md:h-20 mb-2 stroke-white"
                            >
                                <path
                                    fill="#ffffff"
                                    d="M232 220h-28V40a12 12 0 0 0-12-12H64a12 12 0 0 0-12 12v180H24a4 4 0 0 0 0 8h208a4 4 0 0 0 0-8ZM196 40v180h-24V40a11.8 11.8 0 0 0-.7-4H192a4 4 0 0 1 4 4ZM60 40a4 4 0 0 1 4-4h96a4 4 0 0 1 4 4v180H60Zm84 92a12 12 0 1 1-12-12a12 12 0 0 1 12 12Z"
                                ></path>
                            </svg>

                            <h3 className="text-xl font-medium mb-1 tracking-wider">
                                Service Hours
                            </h3>
                            <p className="text-lg">
                                Tuesday - Saturday: 11am - 8pm
                            </p>
                            <p className="text-lg">
                                Sunday &amp; Monday: Closed
                            </p>
                        </div>
                    </div>
                </div>
                <h2 className=" text-7xl md:text-[120px] font-bold tracking-widest text-center bg-[url('/footer_img.jpg')] bg-center bg-no-repeat bg-cover bg-clip-text text-transparent">
                    ETERNAL TATTOO
                </h2>
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white px-8 mt-4 pb-1">
                    <p className="order-2 md:order-1">
                        © TATTOO ALL RIGHTS RESERVED
                    </p>
                    <div className="flex items-center space-x-4 order-1 md:order-2 mb-6 md:mb-0">
                        <a
                            className="border border-white rounded-full p-2 hover:bg-white hover:text-black transition-colors"
                            href="#"
                        >
                            <svg
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                ></path>
                                <path
                                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                ></path>
                            </svg>
                        </a>
                        <a
                            className="border border-white rounded-full p-2 hover:bg-white hover:text-black transition-colors"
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
                        <a
                            className="border border-white rounded-full p-2 hover:bg-white hover:text-black transition-colors font-bold text-lg"
                            href="#"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 432 384"
                                className="h-5 w-5"
                                fill="currentColor"
                            >
                                <path d="M384 103H277V77h107v26zM208 203.5q12 17.5 12 42.5q0 20-8 35q-7 14-21 23q-12 9-30 14q-14 4-34 4H0V56h124q12 0 34 5q13 3 26 12q11 7 18 20q6 13 6 31q0 20-9.5 33.5T172 179q24 7 36 24.5zM55 163h61q17 0 26-6q10-7 10-23q0-9-3.5-15t-9.5-9q-6-4-12-5q-9-2-15-2H55v60zm107 80q0-20-11-29q-11-8-30-8H55v73h64q7 0 17-2q8-2 13.5-5.5T159 260q3-6 3-17zm264-3H289q0 24 13 37q12 11 34 11q15 0 27-8q12-9 14-18h46q-10 35-34 50q-24 16-55 16q-22 0-40-7t-31-21q-13-13-19-32q-7-18-7-40t7-40.5t20-32.5q13-13 30-21q18-8 40-8q24 0 42 9.5t30 25.5q11 15 17 37q5 21 3 42zm-52-34q-2-18-12-30q-9-10-29-10q-13 0-21 4.5T298.5 181t-6.5 13q-3 7-3 12h85z"></path>
                            </svg>
                        </a>
                        <a
                            className="border border-white rounded-full p-2 hover:bg-white hover:text-black transition-colors font-bold text-lg"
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
                    </div>
                    <p className="order-2">Developed By SitesByFilmon</p>
                </div>
            </div>
        </footer>
    );
}
