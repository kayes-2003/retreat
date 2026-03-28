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
          backgroundImage: "url('https://media.istockphoto.com/id/2197640628/photo/aerial-view-of-lush-green-agricultural-fields-in-rural-bangladesh-landscape.jpg?s=612x612&w=0&k=20&c=y6f3tKWDCTD5Avvh2-f8nTxFajww5sjvARghiIf2ZQI=')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        

      {/* WHAT WE CAN OFFER */}


      <div className="relative z-20 flex flex-col justify-center text-left items-start h-screen px-6 md:px-16 lg:px-24">
        
        <h1 className="text-3xl sm:text-3xl md:text-5xl lg:text-7xl font-bold leading-tight font-[sofia] text-white text-left">
         IN LOVE WITH Village
        </h1>
        <p className="max-w-md md:max-w-lg text-sm sm:text-base md:text-lg font-light leading-relaxed text-white mt-2 mb-4">
          We are a couple of nomads who used to explore the globe. The day we stepped our foot on Balinese ground one thing was clear - we fell in love. We kept coming back every few months and understood that this is a love affair for a lifetime. We fully moved here in 2018 and been exploring the island ever since. We’re excited to share what we’ve found and show you this beautiful corner of the world.
        </p>
        
      </div>
      </section>

      {/* Profile  */}

      <section className="py-10 px-4 sm:px-6 md:px-12 lg:px-20 text-white"
      style={{
          backgroundImage: "url('https://media.istockphoto.com/id/2225443651/photo/mango-fruit-hanging-on-mango-tree-in-the-mango-garden.jpg?s=612x612&w=0&k=20&c=hj7WNR_phUrU-kfIT3r9OxVVIvTxYxjeJw1iExlACU0=')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 pt-10 items-center">

          {/* Image */}
          <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] grid grid-cols-1 md:grid-cols-2">
            <Image
              src="/me-01.jpg"
              alt="Syed Kayes Mahmud"
             fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
              Syed Kayes Mahmud
            </h2>

            <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
              “I’ve been traveling my whole life. My parents had a burning passion for exploring which I have inherited. It’s no surprise that I was destined to meet Miller on my vacation on Hawaii. Since then we’ve been sight-seeing together up until we’ve fell in love with Bali.”
            </p>
          </div>
        </div>
      {/* </section> */}

      {/* <section className="py-12 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-900"> */}
  <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

    {/* Image (comes first on mobile) */}
    <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] grid grid-cols-1 md:grid-cols-2 order-1 lg:order-2">
      <Image
        src="/me-03.jpg"
        alt="Syed Kayes Mahmud"
        fill
        className="object-cover"
      />
    </div>

    {/* Text (comes after image on mobile) */}
    <div className="space-y-5 text-left order-2 lg:order-1">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-[Playfair]">
        Syed Kayes Mahmud 
      </h2>

      <p className="text-sm sm:text-base md:text-lg font-medium font-[Montserrat] leading-relaxed">
        “I am inspired by nature and diversity of planet Earth. I’m a photographer and take pictures wherever I go - same goes for my beloved Bali. I am lucky to share my time with amazing Jessie, who is the best companion to explore this island with. Together, we’ve turned every stone in this place and are ready to share our finding with you.”
      </p>

      
    </div>

  </div>
</section>
     




    </main>
  );
}