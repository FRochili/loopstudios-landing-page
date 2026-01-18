"use client"

export default function Footer() {

    const navLinks = ["About", "Careers", "Events", "Products", "Supports"];
    const socialsLogo = [
        {
            title: "facebook",
            link: "/loopstudios-landing-page-main/images/icon-facebook.svg"
        },
        {
            title: "instagram",
            link: "/loopstudios-landing-page-main/images/icon-instagram.svg"
        },
        {
            title: "pinterest",
            link: "/loopstudios-landing-page-main/images/icon-pinterest.svg"
        },
        {
            title: "twitter",
            link: "/loopstudios-landing-page-main/images/icon-twitter.svg"
        }
    ]

    return (
        <div className="relative w-full p-16 md:px-32 bg-black grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-6 justify-items-center">
            <img src="/loopstudios-landing-page-main/images/logo.svg" className="order-1 md:justify-self-start"/>
            <ul id="navLinks" className="order-2 md:order-3 md:text-sm md:justify-self-start flex flex-row gap-4 cursor-pointer">
                {navLinks.map((nav, index) => (
                    <li key={index}>{nav}</li>
                ))}
            </ul>
            <div id="socials" className="order-3 md:order-2 md:justify-self-end flex flex-row gap-4 cursor-pointer">
                {socialsLogo.map((logo, index) => (
                    <img key={index} src={logo.link} />
                ))}
            </div>
            <p className="order-4 md:justify-self-end md:text-sm">© 2021 Loopstudios. All rights reserved.</p>
        </div>
    )
}