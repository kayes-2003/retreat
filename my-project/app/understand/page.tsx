import React from "react";
import Image from "next/image";



export default function Home() {
  return (
    <main className=" ">


<section
  className="relative min-h-screen flex flex-col items-center justify-center text-left px-4"
  style={{
    backgroundImage: "url('https://media.istockphoto.com/id/2205892423/photo/rural-bangladesh-scene-teen-girl-on-bamboo-bridge-over-tranquil-lake.jpg?s=612x612&w=0&k=20&c=ZsvSZ5gibXY2y16MRGZ2mMScjQiU4QGjWEqQynrY9cI=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
  }}
>

  <div className="relative z-20 flex flex-col justify-center items-start h-screen px-6 md:px-20 lg:px-24">
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl capitalize font-bold leading-tight font-[sofia] text-white">
         DIVE INTO Village Life
        </h1>
        <p className="max-w-md md:max-w-lg text-sm sm:text-base md:text-lg font-light leading-relaxed text-white mt-2 mb-4">
         Need a place to get away? There is no better corner in the world to hide from the dull everyday than the magical Bali. Relax on the picturesque beaches, visit numerous spas and reside in the breathtaking resorts this location has to offer – and forget all of your worries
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
              src="/ban_culture7.jpg"
              alt="accesories"
             fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
             COLORFUL CULTURE
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
             The culture of village is as colourful as it can be. Various celebrations, bright clothes, ancient stories and a diverse local lifestyle is something you can experience during your stay. Immerse yourself with the life of Bali and its residents.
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
        src="/culture3.jpg"
        alt="Sustainability practices"
        fill
        className="object-cover"
      />
    </div>

    {/* Text (comes after image on mobile) */}
    <div className="space-y-5 text-left order-2 lg:order-1">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
        ANCIENT MONUMENTS
      </h2>

      <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
         Bali is full of ancient monuments that will take your breath away. Gazebos on the beaches and mystical temples in the forests are just a few of the places to visit for the people thristy of seeing inspiring architecture with deep history.
      </p>
      
    
    </div>

  </div>

        {/* Section-03  */}
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 pt-10 items-center">

   <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] grid grid-cols-1 md:grid-cols-2">
            <Image
              src="/dal_bhat.jpg"
              alt="accesories"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
             EXOTIC FOOD
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
              Hungry for something new? Your search is over. The fresh and exciting cuisine of Bali will make your taste buds happy for weeks to come. Be it street food or fancy local restaurants, we are sure you will find something new to drool over after your stay is over. 
            </p>
            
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


    </main>
  );
}

// export default App;