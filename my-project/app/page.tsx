import React from "react";
import Image from "next/image";
import adventureImg from "../public/plucking_mango.jpg";
import caltureImg from "../public/bn_culture.jpg"; 
import foodImg from "../public/mango_juice.jpg";
import Carousel from "./components/carousel";



export default function Home() {
  return (
    <main className=" ">


<section
  className="relative min-h-screen flex flex-col items-center justify-center text-left px-4"
  style={{
    backgroundImage: "url('https://media.istockphoto.com/id/2221593865/photo/unripe-green-mango-hanging-from-tree-branch-with-soft-background.jpg?s=612x612&w=0&k=20&c=WbW95l6sNZ2UhRgUE1XpiiROccZWwwTOHCxdsklO_Kk=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
  }}
>

  <div className="relative z-20 flex flex-col justify-center items-start h-screen px-6 md:px-20 lg:px-24">
        <p className="text-base sm:text-lg md:text-xl md:mt-15 tracking-[0.3em] uppercase font-light text-[#bed3e6]">
          It’s Time To Visit
        </p>
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-bold leading-tight font-[sofia] text-white">
         Nawab Mango Retreat
        </h1>
        <p className="max-w-md md:max-w-lg text-sm sm:text-base md:text-lg font-light leading-relaxed text-white mt-2 mb-4">
          Crave new adventures, mystical experiences and relaxing beaches? You need
      to visit Bali. We make sure that you’ll get an experience you’ll never
      forget.
        </p>
        {/* <div className="w-16 h-0.5 bg-white/80 mt-8" /> */}
        <a href="/pricing">
        <button className="px-6 md:px-10 py-2 md:py-3 uppercase text-white rounded-full border-2 hover:bg-black font-semibold font-[Montserrat]">
           Learn More
        </button>
      </a>
      </div>

  
</section>

{/* Grid Section */}
<section 
      className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 sm:px-6 md:px-10 py-16 sm:py-20 md:py-32 lg:py-40 font-['Playfair_Display']"
      style={{
        backgroundImage: "url('https://media.istockphoto.com/id/1235495994/photo/mango-fruit-skin-textured-background.jpg?s=612x612&w=0&k=20&c=9-Dpo49ySoAKhYuNBYgRgX1Z-22IM3GsTPmt0WDN69I=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
  {/* Adventure */}
  <div className="relative overflow-hidden rounded-lg shadow-lg">
    <Image
      src={adventureImg}
      alt="Adventure"
      className="w-full h-64 object-cover"
      width={400}
      height={256}
    />
    <div className="p-6 text-center">
      <h3 className="text-2xl md:text-4xl uppercase font-semibold text-white mb-4">
        Adventure
      </h3>
      <a href="/explore">
        <button className="px-6 md:px-10 py-2 md:py-3 uppercase text-white rounded-full border-2 hover:bg-black font-semibold font-[Montserrat]">
          Explore Garden
        </button>
      </a>
      
    </div>
  </div>

  {/* Culture */}
  <div className="relative overflow-hidden rounded-lg shadow-lg">
    <Image
      src={caltureImg}
      alt="Culture"
      className="w-full h-64 object-cover"
      width={400}
      height={256}
    />
    <div className="p-6 text-center">
      <h3 className="text-2xl md:text-4xl uppercase font-semibold text-white mb-4">
        Culture
      </h3>
      <a href="/understand">
        <button className="px-6 md:px-10 py-2 md:py-3 uppercase text-white rounded-full border-2 hover:bg-black font-semibold font-[Montserrat]">
          Understand Village
        </button>
      </a>
    </div>
  </div>

  {/* Relaxation */}
  <div className="relative overflow-hidden rounded-lg shadow-lg">
    <Image
      src={foodImg}
      alt="Relaxation"
      className="w-full h-64 object-cover"
      width={400}
      height={256}
    />
    <div className="p-6 text-center">
      <h3 className="text-2xl md:text-4xl uppercase font-semibold text-white mb-4">
        Relaxation
      </h3>
      <a href="/relax">
        <button className="px-6 md:px-10 py-2 md:py-3 uppercase text-white rounded-full border-2 hover:bg-black font-semibold font-[Montserrat]">
          Relax in Nature
        </button>
      </a>
    </div>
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
              src="/pickle1.jpg"
              alt="accesories"
             fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
              A PLACE TO BE
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
              It’s no coincidence that Bali is one of the top destinations for the Instagram nation. 
        The breathtaking nature, the endless beaches, exotic temples and friendly locals make 
        the island a place for everyone.
              <br /><br />
               We know Bali better than the backs of our hands, meaning that whether you want to plan 
        a surfing holiday or find inner peace on a meditation retreat, we know exactly how to 
        start planning your dream trip to Bali.
            </p>
            <a href="/pricing">
        <button className="px-6 md:px-10 py-2 md:py-3 uppercase text-white rounded-full border-2 hover:bg-black font-semibold font-[Montserrat]">
           Learn more
        </button>
      </a>
          </div>
        </div>
      {/* </section> */}

      {/* Sustainability Section */}
      {/* <section className="py-12 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-900" */}
      
  <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-10">

    {/* Image (comes first on mobile) */}
    <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] grid grid-cols-1 md:grid-cols-2 order-1 lg:order-2">
      <Image
        src="/green_mango.jpg"
        alt="Sustainability practices"
        fill
        className="object-cover"
      />
    </div>

    {/* Text (comes after image on mobile) */}
    <div className="space-y-5 text-left order-2 lg:order-1">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
        A PLACE TO BE
      </h2>

      <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
         It’s no coincidence that Bali is one of the top destinations for the Instagram nation. 
        The breathtaking nature, the endless beaches, exotic temples and friendly locals make 
        the island a place for everyone. <br /><br />
      We know Bali better than the backs of our hands, meaning that whether you want to plan 
        a surfing holiday or find inner peace on a meditation retreat, we know exactly how to 
        start planning your dream trip to Bali.
      </p>
      <a href="/pricing">
        <button className="px-6 md:px-10 py-2 md:py-3 uppercase text-white rounded-full border-2 hover:bg-black font-semibold font-[Montserrat]">
           Learn more
        </button>
      </a>
    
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


{/* Instagram Section */}

  <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">
    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-10 font-[sofia] text-center">
      FOLLOW US ON INSTAGRAM
    </h2>

    {/* Image Grid */}
    <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-2">
      <div className="group">
        <Image
          src="/mango_flower.jpg"
          alt="Ceramic piece"
          width={600}
          height={700}
          className="object-cover w-full"
        />
      </div>
      <div className="group">
        <Image
          src="/insta-01.jpg"
          alt="Instagram showcase"
          width={600}
          height={700}
          className="object-cover w-full"
        />
      </div>
      <div className="group">
        <Image
          src="/reap_yellow_mango.jpg"
          alt="Wall decor"
          width={600}
          height={700}
          className="object-cover w-full"
        />
      </div>
    </div>

    {/* Instagram Button */}
    <div className="mt-12 flex justify-center">
      <a href="#">
        <button className="px-6 md:px-10 py-2 md:py-3 uppercase text-white rounded-full border-2 hover:bg-black font-semibold font-[Montserrat]">
           @Nawab_Mango_Retreat
        </button>
        </a>
    </div>
  </div>
</section>


    </main>
  );
}

// export default App;