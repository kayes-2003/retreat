'use client';

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";


const Carousel = () => {
  return (
    <div className="sm:w-[45%] 2xl:w-[30%] w-[80%] mx-auto text-center mt-20">
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        loop={true}
        autoplay={{
          delay: 2500, // changes every 2.5 seconds
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
          slideShadows: true,
        }}
        navigation={true} // arrows enabled
        pagination={{
          clickable: true,
        }}
        modules={[EffectCoverflow, Navigation, Pagination]}
        className="w-[100%] h-full "
      >
       
        {/* Client 01 */}
        <SwiperSlide>
          <div className="mx-auto max-w-md overflow-hidden bg-white shadow-md md:max-w-2xl mt-5">
  <div className="md:flex">
    <div className="md:shrink-0">
      <Image
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="/people-01.jpg"
        alt="Modern building architecture"
        width={600}
        height={700}
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Mirza Rahman - Chittagong</div>
      
      <p className="mt-2 text-gray-500">
        I never imagined Bangladesh had such a mango retreat! I was truly impressed by the organic farming methods. Enjoying mango juice and pitha while sitting in the mango orchard was a unique experience. Best place for family outings.
      </p>
    </div>
  </div>
</div>
        </SwiperSlide>

           {/* Client 02 */}
        <SwiperSlide>
          <div className="mx-auto max-w-md overflow-hidden  bg-white shadow-md md:max-w-2xl mt-5">
  <div className="md:flex">
    <div className="md:shrink-0">
      <Image
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="/people-02.jpg"
        alt="Modern building architecture"
        width={600}
        height={700}
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Karim - Rajshahi</div>
     
      <p className="mt-2 text-gray-500">
        Even from Rajshahi, the capital of mangoes, I haven't seen such a quality mango retreat! The opportunity to pluck mangoes yourself, modern packaging system, and hospitality - everything was excellent. The conversation about mangoes with local people was memorable.
      </p>
    </div>
  </div>
</div>
        </SwiperSlide>


        
           {/* Client 03 */}

        <SwiperSlide>
          <div className="mx-auto max-w-md overflow-hidden  bg-white shadow-md md:max-w-2xl mt-5">
  <div className="md:flex">
    <div className="md:shrink-0">
      <Image
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="/people-04.jpg"
        alt="Modern building architecture"
        width={600}
        height={700}
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Sarmin Jahan - Sylhet</div>
      
      <p className="mt-2 text-gray-500">
        My heart was refreshed after spending time at Nawab Mango Retreat's orchard. Himsagar, Langra, Amrapali - all varieties were excellent. Through the guided tour, I learned many unknown facts about mango cultivation. Will definitely visit again!
      </p>
    </div>
  </div>
</div>
        </SwiperSlide>

         {/* Client 04 */}

        <SwiperSlide>
          <div className="mx-auto max-w-md overflow-hidden  bg-white shadow-md md:max-w-2xl mt-5">
  <div className="md:flex">
    <div className="md:shrink-0">
      <Image
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="/people-05.jpg"
        alt="Modern building architecture"
        width={600}
        height={700}
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Farzana Hoque - Khulna</div>
      
      <p className="mt-2 text-gray-500">
        Had a wonderful time visiting Nawab Mango Retreat with family. The children were overjoyed plucking mangoes. Authentic local food along with various mango dishes was unique. Cleanliness and safety arrangements were also excellent.
      </p>
    </div>
  </div>
</div>
        </SwiperSlide>


         {/* Client 05 */}


        <SwiperSlide>
          <div className="mx-auto max-w-md overflow-hidden  bg-white shadow-md md:max-w-2xl mt-5">
  <div className="md:flex">
    <div className="md:shrink-0">
      <Image
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="/people-06.jpg"
        alt="Modern building architecture"
        width={600}
        height={700}
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Shahidul Islam - Bogura</div>
      
      <p className="mt-2 text-gray-500">
        I was truly impressed by Nawab Mango Retreat's organic farming methods. The combination of modern technology and traditional mango cultivation is excellent. The taste of Gobindobhog mangoes here is something else
      </p>
    </div>
  </div>
</div>
        </SwiperSlide>


           {/* Client 06 */}
        <SwiperSlide>
          <div className="mx-auto max-w-md overflow-hidden  bg-white shadow-md md:max-w-2xl mt-5">
  <div className="md:flex">
    <div className="md:shrink-0">
      <Image
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="/people-07.jpg"
        alt="Modern building architecture"
        width={600}
        height={700}
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Tania Sultana - Narayanganj</div>
      
      <p className="mt-2 text-gray-500">
       An amazing location for photography! Nawab Mango Retreat has dedicated spots for photoshoots in the mango orchard. Perfect place to visit with friends during mango season. The mango ice cream at the cafeteria was delicious!
      </p>
    </div>
  </div>
</div>
        </SwiperSlide>

           {/* Client 07 */}

        <SwiperSlide>
          <div className="mx-auto max-w-md overflow-hidden bg-white shadow-md md:max-w-2xl mt-5">
  <div className="md:flex">
    <div className="md:shrink-0">
      <Image
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="/people-10.jpg"
        alt="Modern building architecture"
        width={600}
        height={700}
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Dr. Hasan Mahmud - Mymensingh</div>
      
      <p className="mt-2 text-gray-500">
        I had the opportunity to professionally observe Nawab Mango Retreat's farm management system. The way mangoes are preserved, packaged, and marketed is truly commendable. It's an ideal learning center for agribusiness students.
      </p>
    </div>
  </div>
</div>
        </SwiperSlide>

           {/* Client 08 */}

        <SwiperSlide>
          <div className="mx-auto max-w-md overflow-hidden bg-white shadow-md md:max-w-2xl mt-5">
  <div className="md:flex">
    <div className="md:shrink-0">
      <Image
        className="h-48 w-full object-cover md:h-full md:w-48"
        src="/people-09.jpg"
        alt="Modern building architecture"
        width={600}
        height={700}
      />
    </div>
    <div className="p-8">
      <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">Fahim Ahmed - Barishal</div>
      
      <p className="mt-2 text-gray-500">
        I thought it might be overrated after seeing it on Instagram, but after visiting Nawab Mango Retreat, I realized reality is even more beautiful! Resort-like environment, watching sunset while sitting in the mango orchard, and cultural programs at night - I want to give 10 out of 10. Unique experience!
      </p>
    </div>
  </div>
</div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default Carousel;