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
          backgroundImage: "url('https://media.istockphoto.com/id/2182408812/vector/summer-panoramic-background-with-bright-abstract-tropical-fruits-mango-pattern.jpg?s=612x612&w=0&k=20&c=QEXrNq6wCIwz-L72rzEYQww8fLuUM6fo1K8QUm5n-U8=')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        

      {/* WHAT WE CAN OFFER */}


      <div className="relative z-20 flex flex-col justify-center text-left items-start h-screen px-6 md:px-16 lg:px-24">
        
        <h1 className="text-3xl sm:text-3xl md:text-5xl lg:text-7xl font-bold leading-tight font-[sofia] text-black text-left">
         LET's Visit 
        </h1>
        <p className="max-w-md md:max-w-lg text-sm sm:text-base md:text-lg font-light leading-relaxed text-black mt-2 mb-4">
          We’ve been obsessed with exploring this island for several years – let us show you the best spots we’ve found! From breathtaking locations to colorful culture and relaxing mood, we can help you organize a memorable stay in one of the most magical places on the planet.
        </p>
        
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


 {/* Second Section */}
      <section className="bg-cyan-950 py-12 px-4 sm:px-6 md:px-12 lg:px-20 text-white"
      style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2207721177/vector/old-rustic-dirty-messy-splattered-weathered-run-down-blotched-mottled-marbled-very-dark.jpg?s=612x612&w=0&k=20&c=zcB67DdM8nofO_zakoGsHS4XLuwWOV5u9Z1IYdSbiJY=')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "left",
      }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left Side */}
          <div className="space-y-10">
            
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[sofia]">
                Headquarters
              </h2>
              <p className="text-sm sm:text-base md:text-lg mt-4 leading-relaxed">
                The Nawab Studio <br />
                8241 Us 41, <br />
                Monteagle, TN 37356
              </p>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[sofia]">
                Collaborations
              </h2>
              <p className="text-sm sm:text-base md:text-lg mt-4 leading-relaxed">
                Reach out at <br /> find@retreat.com
              </p>
            </div>

          </div>

          {/* Right Side Form */}
          <form className="space-y-5 bg-white/5 p-6 sm:p-8 rounded-lg">

            <div>
              <label className="block mb-1 font-semibold">
                Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-2 rounded bg-amber-100 text-black"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Last name</label>
              <input
                type="text"
                placeholder="Your last name"
                className="w-full px-4 py-2 rounded bg-amber-100 text-black"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2 rounded bg-amber-100 text-black"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Message <span className="text-red-400">*</span>
              </label>
              <textarea
                rows={4}
                placeholder="Enter your message"
                className="w-full px-4 py-2 rounded bg-amber-100 text-black"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 border-2 border-white hover:bg-black transition font-semibold"
            >
              SEND MESSAGE
            </button>
          </form>

        </div>
      </section>

     


    </main>
  );
}