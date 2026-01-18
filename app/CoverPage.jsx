"use client"
import { useState } from "react"

export default function CoverPage() {

    const [isNavbarClose, setIsNavbarClose] = useState(true);
    const toggleNavbar = (() => {
        setIsNavbarClose(!isNavbarClose);
    }) 

    const navLinks = ["About", "Careers", "Events", "Products", "Supports"];

    return (
        <div className="relative w-full">
            <picture>
                <source media="(min-width:768px)" srcSet="/loopstudios-landing-page-main/images/desktop/image-hero.jpg" />
                <img src="/loopstudios-landing-page-main/images/mobile/image-hero.jpg" className="w-full h-[500px] object-cover" />
            </picture>

            <div className="w-full absolute inset-0 p-16 md:px-32 flex flex-col">
                <div className="flex justify-between z-99">
                    <img src="/loopstudios-landing-page-main/images/logo.svg" />
                    <nav id="navbar_horizontal" className="hidden md:block">
                        <ul className="h-full list-none flex flex-row gap-4 justify-center">
                            {navLinks.map((link) => (
                                <li key={link} className="cursor-pointer relative group w-fit">
                                    <span className="text-md font-alata">{link}</span>
                                    <span className="absolute -bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <button onClick={toggleNavbar} className={`md:hidden cursor-pointer transition-transform duration-500 ease-in-out ${isNavbarClose ? "rotate-0" : "rotate-180"}`}>
                        <img src = {isNavbarClose ? "/loopstudios-landing-page-main/images/icon-hamburger.svg" : "/loopstudios-landing-page-main/images/icon-close.svg"} />
                    </button>
                </div>
                <div className="flex flex-1 items-center">
                    <h1 className="text-5xl md:text-6xl uppercase max-w-[576px] border-2 p-6 font-josefin">Immersive<br />experiences<br />that deliver</h1>
                </div>
            </div>

            <div id="navbar_vertical" className={`fixed inset-0 w-full h-full p-16 bg-black transition-all ease-in-out duration-500 ${isNavbarClose ? "translate-x-full" : "translate-x-0"}`}>
                <ul className="h-full list-none flex flex-col gap-10 justify-center">
                    {navLinks.map((link) => (
                        <li key={link} className="cursor-pointer relative group w-fit">
                            <span className="uppercase text-3xl">{link}</span>
                            <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}