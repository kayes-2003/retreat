import React from "react";
import Carousel from "../components/carousel";
import Image from "next/image";
import adventureImg from "@/public/plucking_mango.jpg";
import caltureImg from "@/public/bn_culture.jpg"
import foodImg from "@/public/mango_juice.jpg";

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


      <div className="relative z-20 flex flex-col justify-center text-left items-start h-screen px-6 md:px-16 lg:px-24">
        
        <h1 className="text-3xl sm:text-3xl md:text-5xl lg:text-7xl font-bold leading-tight font-[sofia] text-black text-left">
         LET US ORGANIZE YOUR TRIP
        </h1>
        <p className="max-w-md md:max-w-lg text-sm sm:text-base md:text-lg font-light leading-relaxed text-black mt-2 mb-4">
          Need a place to get away? There is no better corner in the world to hide from the dull everyday than the magical Bali. Relax on the picturesque beaches, visit numerous spas and reside in the breathtaking resorts this location has to offer – and forget all of your worries.
        </p>
        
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

     


    </main>
  );
}