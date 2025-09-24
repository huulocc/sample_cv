import React from 'react'
import "./testimonials.css";
import { Data } from "./Data";

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination } from 'swiper/modules';

const Testimonials = () => {
  return (
    <section className="testimonial container section"> 
        <h1 className="section_title"> My Clients Say</h1>
        <h4 className="section_subtitle"> Testinomial </h4>

        <Swiper className="testinomial_container"
        loop = {true}
        grabCursor = {true}
        spaceBetween={24}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          576: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 48,
          },
        }}
        modules={[Pagination]}
        >
          {Data.map(({id, image, title, description}) => {
            return (
              <SwiperSlide className='testimonial_card' key={id}>
                <img src={image} alt='' className='testimonial_img'></img>

                <h3 className="testimonial_name">{title}</h3>
                <p className="testimonial_description">{description}</p>
              </SwiperSlide>
            )
          })}
        </Swiper>
    </section>
  )
}

export default Testimonials; 