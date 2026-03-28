import React from "react";
import Carousel from "../components/carousel";

export default function Pricing() {
  return (
    <main className="min-h-screen bg-green-50 text-gray-800">

      {/* Hero Section */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-4"
        style={{
          backgroundImage: "url('https://media.istockphoto.com/id/2265371224/photo/blooming-mango-tree-flowers-with-green-leaves-against-a-blue-sky-background.jpg?s=612x612&w=0&k=20&c=FOzy5tdBVuqxLJGGuxq_KnyrHbKlnhZ_Jqj_b-GTASc=')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        

      {/* WHAT WE CAN OFFER */}

      <div className="relative z-20 flex flex-col justify-center text-left items-start h-screen px-6 md:px-16 lg:px-24 md:mr-80">
        
        <h1 className="text-3xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight font-[sofia] text-black text-left">
         WHAT WE CAN OFFER
        </h1>
        <p className="max-w-md md:max-w-lg text-sm sm:text-base md:text-lg font-light leading-relaxed text-black mt-2 mb-4">
          Need a place to get away? There is no better corner in the world to hide from the dull everyday than the magical Bali. Relax on the picturesque beaches, visit numerous spas and reside in the breathtaking resorts this location has to offer – and forget all of your worries.
        </p>
        
      </div>

        
      </section>



     {/* RELAX IN NMR */}
<section className="bg-amber-400 text-black py-12 md:py-16 lg:py-20 px-6 sm:px-8 md:px-12 lg:px-20"
style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2257530090/photo/abstract-background-of-colorful-organic-macro-mango-peel.jpg?s=612x612&w=0&k=20&c=bIEnFSSTdGBG_H7mi2I8z14VnL9JEzVn7HswwQonPOY=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "left",
      }}>
  <div className="container mx-auto">
    {/* Mobile Layout (default) */}
    <div className="block lg:hidden space-y-8">
      {/* Text Content */}
      <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
        <h2 className="text-4xl sm:text-5xl font-extrabold uppercase font-['Playfair_Display'] tracking-wide">
          RELAX IN
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed font-['Montserrat'] text-gray-800 max-w-2xl mx-auto sm:mx-0">
          Amazing, all-inclusive resorts, beautiful beaches and mindfulness sessions – 
          these are just a few of the things that will help you relax and enjoy your holiday.
        </p>
        
        {/* Price on Mobile - Centered */}
        <div className="flex justify-center sm:justify-start">
          <div className="flex items-baseline gap-2 sm:gap-3 text-black font-['Playfair_Display']">
            <span className="text-xs sm:text-sm tracking-widest uppercase font-medium">FROM</span>
            <span className="text-5xl sm:text-6xl font-bold">$</span>
            <span className="text-4xl sm:text-5xl font-bold">420</span>
          </div>
        </div>
        
        {/* Button */}
        <div className="flex justify-center sm:justify-start">
          <a href="/relax">
            <button className="px-8 sm:px-10 md:px-12 py-2.5 sm:py-3 text-black rounded-full border-2 border-black hover:bg-black hover:text-amber-400 hover:border-black transition-all duration-300 font-semibold text-sm sm:text-base uppercase tracking-wide">
              LEARN MORE
            </button>
          </a>
        </div>
      </div>
    </div>

    {/* Desktop Layout (lg and above) */}
    <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
      {/* Left Side - Text & Button */}
      <div className="space-y-6 xl:space-y-8">
        <h2 className="text-4xl xl:text-5xl 2xl:text-6xl font-extrabold uppercase font-['Playfair_Display'] tracking-wide">
          RELAX IN 
        </h2>
        <p className="text-base xl:text-lg leading-relaxed font-['Montserrat'] text-gray-800">
          Explore the tropical nature, hop on a scooter to drive around the island or choose other activities, such as water sports, to make your holiday memorable.
        </p>
        <a href="/relax">
          <button className="px-10 xl:px-12 py-2.5 xl:py-3 text-black rounded-full border-2 border-black hover:bg-black hover:text-amber-400 hover:border-black transition-all duration-300 font-semibold text-sm xl:text-base uppercase tracking-wide">
            LEARN MORE
          </button>
        </a>
      </div>

      {/* Right Side - Price */}
      <div className="flex items-center justify-end">
        <div className="flex items-baseline gap-3 text-black font-['Playfair_Display']">
          <span className="text-base xl:text-lg tracking-widest uppercase font-medium">FROM</span>
          <span className="text-6xl xl:text-7xl 2xl:text-8xl font-bold">$</span>
          <span className="text-5xl xl:text-6xl 2xl:text-7xl font-bold">420</span>
        </div>
      </div>
    </div>
  </div>
</section>



      {/* ADVENTURE IN NMR */}
<section className="bg-amber-400 text-black py-12 md:py-16 lg:py-20 px-6 sm:px-8 md:px-12 lg:px-20"
style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2152393666/photo/lemon-yellow-gold-amber-orange-mustard-white-abstract-watercolor-colorful-art-background.jpg?s=612x612&w=0&k=20&c=7mMgHk_5f5oUbuZLCfROCwiBRAEq3BISg-i36YQDV6I=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "left",
      }}>
  <div className="container mx-auto">
    {/* Mobile Layout (default) */}
    <div className="block lg:hidden space-y-8">
      {/* Text Content */}
      <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
        <h2 className="text-4xl sm:text-5xl font-extrabold uppercase font-['Playfair_Display'] tracking-wide">
          ADVENTURE IN
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed font-['Montserrat'] text-gray-800 max-w-2xl mx-auto sm:mx-0">
          Explore the tropical nature, hop on a scooter to drive around the island or choose other activities, such as water sports, to make your holiday memorable.
        </p>
        
        {/* Price on Mobile - Centered */}
        <div className="flex justify-center sm:justify-start">
          <div className="flex items-baseline gap-2 sm:gap-3 text-black font-['Playfair_Display']">
            <span className="text-xs sm:text-sm tracking-widest uppercase font-medium">FROM</span>
            <span className="text-5xl sm:text-6xl font-bold">$</span>
            <span className="text-4xl sm:text-5xl font-bold">569</span>
          </div>
        </div>
        
        {/* Button */}
        <div className="flex justify-center sm:justify-start">
          <a href="/explore">
            <button className="px-8 sm:px-10 md:px-12 py-2.5 sm:py-3 text-black rounded-full border-2 border-black hover:bg-black hover:text-amber-400 hover:border-black transition-all duration-300 font-semibold text-sm sm:text-base uppercase tracking-wide">
              LEARN MORE
            </button>
          </a>
        </div>
      </div>
    </div>

    {/* Desktop Layout (lg and above) */}
    <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
      {/* Left Side - Text & Button */}
      <div className="space-y-6 xl:space-y-8">
        <h2 className="text-4xl xl:text-5xl 2xl:text-6xl font-extrabold uppercase font-['Playfair_Display'] tracking-wide">
         ADVENTURE IN
        </h2>
        <p className="text-base xl:text-lg leading-relaxed font-['Montserrat'] text-gray-800">
          Explore the tropical nature, hop on a scooter to drive around the island or choose other activities, such as water sports, to make your holiday memorable.
        </p>
        <a href="/explore">
          <button className="px-10 xl:px-12 py-2.5 xl:py-3 text-black rounded-full border-2 border-black hover:bg-black hover:text-amber-400 hover:border-black transition-all duration-300 font-semibold text-sm xl:text-base uppercase tracking-wide">
            LEARN MORE
          </button>
        </a>
      </div>

      {/* Right Side - Price */}
      <div className="flex items-center justify-end">
        <div className="flex items-baseline gap-3 text-black font-['Playfair_Display']">
          <span className="text-base xl:text-lg tracking-widest uppercase font-medium">FROM</span>
          <span className="text-6xl xl:text-7xl 2xl:text-8xl font-bold">$</span>
          <span className="text-5xl xl:text-6xl 2xl:text-7xl font-bold">569</span>
        </div>
      </div>
    </div>
  </div>
</section>



      {/*  FEEL THE CULTURE */}
<section className="bg-amber-400 text-black py-12 md:py-16 lg:py-20 px-6 sm:px-8 md:px-12 lg:px-20"
style={{
        backgroundImage: "url('https://media.istockphoto.com/id/1303799619/photo/fresh-mango-tropical-fruit-with-garden-on-background.jpg?s=612x612&w=0&k=20&c=OkjP2ezekT2jrmbXzdo-Dh6FEjfJIVKy0ft6sqsXblY=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "left",
      }}>
  <div className="container mx-auto">
    {/* Mobile Layout (default) */}
    <div className="block lg:hidden space-y-8">
      {/* Text Content */}
      <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
        <h2 className="text-4xl sm:text-5xl font-extrabold uppercase font-['Playfair_Display'] tracking-wide">
          FEEL THE CULTURE
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed font-['Montserrat'] text-gray-800 max-w-2xl mx-auto sm:mx-0">
          The Balinese culture is ready for the curious – ancient monuments, local festivals and exotic food make you leave the island with deeper knowledge of its lifestyle.
        </p>
        
        {/* Price on Mobile - Centered */}
        <div className="flex justify-center sm:justify-start">
          <div className="flex items-baseline gap-2 sm:gap-3 text-black font-['Playfair_Display']">
            <span className="text-xs sm:text-sm tracking-widest uppercase font-medium">FROM</span>
            <span className="text-5xl sm:text-6xl font-bold">$</span>
            <span className="text-4xl sm:text-5xl font-bold">514</span>
          </div>
        </div>
        
        {/* Button */}
        <div className="flex justify-center sm:justify-start">
          <a href="/understand">
            <button className="px-8 sm:px-10 md:px-12 py-2.5 sm:py-3 text-black rounded-full border-2 border-black hover:bg-black hover:text-amber-400 hover:border-black transition-all duration-300 font-semibold text-sm sm:text-base uppercase tracking-wide">
              LEARN MORE
            </button>
          </a>
        </div>
      </div>
    </div>

    {/* Desktop Layout (lg and above) */}
    <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
      {/* Left Side - Text & Button */}
      <div className="space-y-6 xl:space-y-8">
        <h2 className="text-4xl xl:text-5xl 2xl:text-6xl font-extrabold uppercase font-['Playfair_Display'] tracking-wide">
          FEEL THE CULTURE
        </h2>
        <p className="text-base xl:text-lg leading-relaxed font-['Montserrat'] text-gray-800">
          The Balinese culture is ready for the curious – ancient monuments, local festivals and exotic food make you leave the island with deeper knowledge of its lifestyle.
        </p>
        <a href="/understand">
          <button className="px-10 xl:px-12 py-2.5 xl:py-3 text-black rounded-full border-2 border-black hover:bg-black hover:text-amber-400 hover:border-black transition-all duration-300 font-semibold text-sm xl:text-base uppercase tracking-wide">
            LEARN MORE
          </button>
        </a>
      </div>

      {/* Right Side - Price */}
      <div className="flex items-center justify-end">
        <div className="flex items-baseline gap-3 text-black font-['Playfair_Display']">
          <span className="text-base xl:text-lg tracking-widest uppercase font-medium">FROM</span>
          <span className="text-6xl xl:text-7xl 2xl:text-8xl font-bold">$</span>
          <span className="text-5xl xl:text-6xl 2xl:text-7xl font-bold">514</span>
        </div>
      </div>
    </div>
  </div>
</section>


      {/*  PERSONAL ADVENTURE */}
<section className="bg-amber-400 text-black py-12 md:py-16 lg:py-20 px-6 sm:px-8 md:px-12 lg:px-20"
style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2231772582/photo/pineapple-tropical-fruit-ice-cream-texture.jpg?s=612x612&w=0&k=20&c=1OhBDH2bmJ7pZ_Y89-S_7jO7ysSYTow9n4o8IvYf8s4=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "left",
      }}>
  <div className="container mx-auto">
    {/* Mobile Layout (default) */}
    <div className="block lg:hidden space-y-8">
      {/* Text Content */}
      <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
        <h2 className="text-4xl sm:text-5xl font-extrabold uppercase font-['Playfair_Display'] tracking-wide">
          PERSONAL ADVENTURE
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed font-['Montserrat'] text-gray-800 max-w-2xl mx-auto sm:mx-0">
          Looking for something a bit more out there? No problem. We are here to help you plan your special experience and find the best solutions on how to make your wishes come true. Contact us to make your dream vacation come true.
        </p>
        
        {/* Price on Mobile - Centered */}
        <div className="flex justify-center sm:justify-start">
          <div className="flex items-baseline gap-2 sm:gap-3 text-black font-['Playfair_Display']">
            <span className="text-xs sm:text-sm tracking-widest uppercase font-medium">FROM</span>
            <span className="text-5xl sm:text-6xl font-bold">$</span>
            <span className="text-4xl sm:text-5xl font-bold">611</span>
          </div>
        </div>
        
        
      </div>
    </div>

    {/* Desktop Layout (lg and above) */}
    <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
      {/* Left Side - Text & Button */}
      <div className="space-y-6 xl:space-y-8">
        <h2 className="text-4xl xl:text-5xl 2xl:text-6xl font-extrabold uppercase font-['Playfair_Display'] tracking-wide">
          PERSONAL ADVENTURE
        </h2>
        <p className="text-base xl:text-lg leading-relaxed font-['Montserrat'] text-gray-800">
          Looking for something a bit more out there? No problem. We are here to help you plan your special experience and find the best solutions on how to make your wishes come true. Contact us to make your dream vacation come true.
        </p>
        
      </div>

      {/* Right Side - Price */}
      <div className="flex items-center justify-end">
        <div className="flex items-baseline gap-3 text-black font-['Playfair_Display']">
          <span className="text-base xl:text-lg tracking-widest uppercase font-medium">FROM</span>
          <span className="text-6xl xl:text-7xl 2xl:text-8xl font-bold">$</span>
          <span className="text-5xl xl:text-6xl 2xl:text-7xl font-bold">611</span>
        </div>
      </div>
    </div>
  </div>
</section>


     {/* Testimonials */}
<section className="relative w-full h-max-1/3 bg-gray-900 text-white"
style={{
        backgroundImage: "url('https://media.istockphoto.com/id/994648940/photo/wooden-crate-with-assorted-mangos-in-rustic-kitchen-natural-lighting.jpg?s=612x612&w=0&k=20&c=qDnpo8yKWjfLUnjEOfDI3NPPMuETkEznYO1YJl4k2Eo=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "left",
      }}>
        <div className="relative z-10 container mx-auto px-6 py-16 md:py-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-10 font-[sofia] text-center">
            WHAT THEY SAY ABOUT US
          </h2>
      <Carousel />
          
        </div>
        </section>
    </main>
  );
}