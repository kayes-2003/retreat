import React from "react";
import Image from "next/image";



export default function Home() {
  return (
    <main className=" ">


<section
  className="relative min-h-screen flex flex-col items-center justify-center text-left px-4"
  style={{
    backgroundImage: "url('https://media.istockphoto.com/id/1200963369/photo/hand-sowing-seeds.jpg?s=612x612&w=0&k=20&c=-KU-a5ZJya6hwDo-itsc6JNs388STG3fLgIOYpouxVg=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
  }}
>

  <div className="relative z-20 flex flex-col justify-center items-start h-screen px-6 md:px-20 lg:px-24">
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-bold leading-tight font-[sofia] text-white">
        EXPERIENCE HEAVEN
        </h1>
        <p className="max-w-md md:max-w-lg text-sm sm:text-base md:text-lg font-light leading-relaxed text-white mt-2 mb-4">
         If you want to find as many adventures as you can find, Bali is the place for you. Hop on a scooter, surf the waves or explore the beautiful nature full of exciting wildlife - wherever you go, the island will offer a lot of exciting opportunities for your adventurous heart.
        </p>
        
      </div>
</section>





          {/* Section 1 */}


      <section className="py-10 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-900"
       style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2217282466/photo/farmer-presenting-golden-ripe-mango-in-palm-with-tree-background.jpg?s=612x612&w=0&k=20&c=1G2xExwp0-3wPrFolROyVm3zGEr4KQYscc3G6EJvJFI=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "left",
      }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 pt-10 items-center">

          {/* Image */}
          <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] grid grid-cols-1 md:grid-cols-2">
            <Image
              src="/action.jpg"
              alt="accesories"
             fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
             ROADS FULL OF SIGHTS
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
             village is a palce full of things to experience - ancient architecture, beautiful beaches and amazing nature. Whether you have limited time or love the wind in your hair, there is a way to see it all. A scooter will definitely become one of your best friends during your stay in the picturesque village.
            </p>
            
          </div>
        </div>
      {/* </section> */}

      {/* Sustainability Section */}
      {/* <section className="py-12 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-900" */}

        {/* SECTION-02  */}
      
  <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-10">

    {/* Image (comes first on mobile) */}
    <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] grid grid-cols-1 md:grid-cols-2 order-1 lg:order-2">
      <Image
        src="/action6.jpg"
        alt="Sustainability practices"
        fill
        className="object-cover"
      />
    </div>

    {/* Text (comes after image on mobile) */}
    <div className="space-y-5 text-left order-2 lg:order-1">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
        FRIENDLY WILDLIFE
      </h2>

      <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
         Have you ever given a fist bump to a monkey? If not, it is time to do it - there is plenty of friendly monkeys ready to socialize for a treat. Bali is full of amazing wildlife, which can be explored by people in love with nature.
      </p>
      
    
    </div>

  </div>

        {/* Section-03  */}
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 pt-10 items-center">

   <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] grid grid-cols-1 md:grid-cols-2">
            <Image
              src="/action7.jpg"
              alt="accesories"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
              PLAYFUL WAVES
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
              The inspiring nature of villge and the magical essence of its culture creates a unique environment for everyone who wants to practice being mindful and open their hearts up for the colorful experiences this life has to offer. 
            </p>
            
          </div>
          </div>


          {/* Section-04  */}

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-10">

    {/* Image (comes first on mobile) */}
    <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] grid grid-cols-1 md:grid-cols-2 order-1 lg:order-2">
      <Image
        src="/action8.jpg"
        alt="Sustainability practices"
        fill
        className="object-cover"
      />
    </div>

    {/* Text (comes after image on mobile) */}
    <div className="space-y-5 text-left order-2 lg:order-1">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
        IMPRESSIVE NATURE
      </h2>

      <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
         There’s a reason Bali is on the bucket list of many. Bali’s central mountains include several peaks over 2,000 metres and active volcanoes for lovers of heights. The island is full of beautiful beaches, which are surrounded by the coral reefs as well as rich forests. If you are in search of breathtaking views - you got it!
      </p>
      
    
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




    </main>
  );
}

// export default App;