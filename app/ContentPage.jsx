"use client"

export default function ContentPage() {
    
    const creationsList = [
        {
            title: "Deep earth",
            image_mobile: "/loopstudios-landing-page-main/images/mobile/image-deep-earth.jpg",
            image_desktop: "/loopstudios-landing-page-main/images/desktop/image-deep-earth.jpg",
        },
        {
            title: "Night arcade",
            image_mobile: "/loopstudios-landing-page-main/images/mobile/image-night-arcade.jpg",
            image_desktop: "/loopstudios-landing-page-main/images/desktop/image-night-arcade.jpg",
        },
        {
            title: "Soccer team VR",
            image_mobile: "/loopstudios-landing-page-main/images/mobile/image-soccer-team.jpg",
            image_desktop: "/loopstudios-landing-page-main/images/desktop/image-soccer-team.jpg",
        },
        {
            title: "The grid",
            image_mobile: "/loopstudios-landing-page-main/images/mobile/image-grid.jpg",
            image_desktop: "/loopstudios-landing-page-main/images/desktop/image-grid.jpg",
        },
        {
            title: "From up above VR",
            image_mobile: "/loopstudios-landing-page-main/images/mobile/image-from-above.jpg",
            image_desktop: "/loopstudios-landing-page-main/images/desktop/image-from-above.jpg",
        },
        {
            title: "Pocket borealis",
            image_mobile: "/loopstudios-landing-page-main/images/mobile/image-pocket-borealis.jpg",
            image_desktop: "/loopstudios-landing-page-main/images/desktop/image-pocket-borealis.jpg",
        },
        {
            title: "The curiosity",
            image_mobile: "/loopstudios-landing-page-main/images/mobile/image-curiosity.jpg",
            image_desktop: "/loopstudios-landing-page-main/images/desktop/image-curiosity.jpg",
        },
        {
            title: "Make it fisheye",
            image_mobile: "/loopstudios-landing-page-main/images/mobile/image-fisheye.jpg",
            image_desktop: "/loopstudios-landing-page-main/images/desktop/image-fisheye.jpg",
        }
    ];

    return (
        <div id="container" className="relative w-full p-16 md:px-32 bg-white">
            <div id="content_1" className="text-black flex flex-col gap-10 mt-30">
                <picture>
                    <source media="(min-width:768px)" srcSet="/loopstudios-landing-page-main/images/desktop/image-interactive.jpg" />
                    <img src="/loopstudios-landing-page-main/images/mobile/image-interactive.jpg" className="w-full object-cover"/>
                </picture>
                <div id="content-1-text-container" className="p-8 flex flex-col gap-10 text-center items-center">
                    <h1 className="font-josefin text-5xl uppercase">The leader in interactive VR</h1>
                    <p className="font-alata text-xl text-gray-400">Founded in 2011, Loopstudios has been producing world-class virtual reality
                        projects for some of the best companies around the globe. Our award-winning
                        creations have transformed businesses through digital experiences that bind
                        to their brand.</p>
                </div>
            </div>

            <div id="content_2" className="grid grip-cols-1 gap-10 mt-30 justify-items-center items-center">
                <h1 className="order-1 font-josefin text-5xl uppercase text-black">Our creations</h1>
                <button className="order-3 md:order-2 text-xl text-black tracking-[0.5em] font-alata uppercase border-2 border-black w-48 p-4 cursor-pointer transition-all duration-300 hover:bg-gray-950 hover:text-white">see all</button>
                <div className="order-2 md:order-3 grid grid-cols-1 md:grid-cols-4 gap-4">
                    {creationsList.map((creation, index) => (
                        <div key={index} className="relative cursor-pointer transition-all duration-300 hover:opacity-70">
                            <picture>
                                <source media="(min-width:768px)" srcSet={creation.image_desktop} />
                                <img src={creation.image_mobile} className="w-full object-cover" />
                            </picture>
                            <h1 className="absolute bottom-4 left-4 w-1/3 font-josefin text-3xl uppercase">{creation.title}</h1>
                        </div>
                    ))}
                    
                </div>
            </div>
        </div>
    )
}
