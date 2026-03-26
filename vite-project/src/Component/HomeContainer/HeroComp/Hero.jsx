import React from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css'
import { Navigation, Pagination , Scrollbar,Autoplay} from 'swiper/modules';

import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const Hero = () => {
  return (
   <>
   <Swiper 
   modules={[Navigation, Pagination,Scrollbar,Autoplay]} 
   navigation
   pagination = {{clickable:true}} 
//    scrollbar = {{draggable: true}}
   className='h-[50vh]'
   autoplay={{
    delay:250,
    pauseOnMouseEnter:true,
    disableOnInteraction:false
   }}
   >
      <SwiperSlide>
        <img className='w-full h-[100%] object-conver'
        src='https://marketinghack4u.com/wp-content/uploads/2025/05/Ekart-Franchise-Cost.jpg' alt='no img'/>
      </SwiperSlide>
      <SwiperSlide>
        <img className='w-full h-[100%] object-conver'
        src='https://www.techgenyz.com/wp-content/uploads/2022/08/flipkart-ekart.jpg'
        alt='image is not there'/>
      </SwiperSlide>
      <SwiperSlide>
        <img className='w-full h-[100%] object-conver'
        src='https://tse4.mm.bing.net/th/id/OIP._gct27anW1fjsl0p2x1CQAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3'
        alt='images'/>
      </SwiperSlide>
    </Swiper>
   </>
  )
}

export default Hero