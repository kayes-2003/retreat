import React from "react";
import Image from "next/image";



export default function Home() {
  return (
    <main className=" ">


<section
  className="relative min-h-screen flex flex-col items-center justify-center text-left px-4"
  style={{
    backgroundImage: "url('https://media.istockphoto.com/id/1338548097/photo/fire-pit-at-cottage.jpg?s=612x612&w=0&k=20&c=7neQdFZVpWKssh-K5SYkAL5mOuAZUi-_Evc6ejgMbVo=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
  }}
>

  <div className="relative z-20 flex flex-col justify-center items-start h-screen px-6 md:px-20 lg:px-24">
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-bold leading-tight font-[sofia] text-white">
         It’s Time To RELAX
        </h1>
        <p className="max-w-md md:max-w-lg text-sm sm:text-base md:text-lg font-light leading-relaxed text-white mt-2 mb-4">
          Need a place to get away? There is no better corner in the world to hide from the dull everyday than the magical Bali. Relax on the picturesque beaches, visit numerous spas and reside in the breathtaking resorts this location has to offer – and forget all of your worries.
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
              src="/house.jpg"
              alt="accesories"
             fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
             BEAUTIFUL RESORTS
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
             Do you want to wake up with the view of perfect sandy beaches just 5 minutes away from having your feet washed by the clear waves of the blue sea? There is plenty of marvelous resorts to choose from.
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
        src="/pickle1.jpg"
        alt="Sustainability practices"
        fill
        className="object-cover"
      />
    </div>

    {/* Text (comes after image on mobile) */}
    <div className="space-y-5 text-left order-2 lg:order-1">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
        TREDITIONAL FOOD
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
              src="/relax4.jpg"
              alt="accesories"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
              MINDFULNESS PRACTICES
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
              The inspiring nature of villge and the magical essence of its culture creates a unique environment for everyone who wants to practice being mindful and open their hearts up for the colorful experiences this life has to offer. 
            </p>
            
          </div>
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



    </main>
  );
}

// export default App;