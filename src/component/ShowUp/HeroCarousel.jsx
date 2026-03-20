import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';


import CarouselSlaid from './CarouselSlaid';
import bg1 from "../../assets/HeroBg/hero1.jpg"
import bg2 from "../../assets/HeroBg/hero2.jpg"
import bg3 from "../../assets/HeroBg/hero3.jpg"
import bg4 from "../../assets/HeroBg/hero4.jpg"


const HeroCarousel = () => {

    const slide = [
        {
            image: bg1
        },
        {
            image: bg2
        }, {
            image: bg3
        }, {
            image: bg4
        },
    ]
    return (
        <div className='relative'>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >
                {
                    slide.map((image, index) => (
                        <SwiperSlide key={index}>
                            <CarouselSlaid image={image.image} key={index}></CarouselSlaid>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            <div className='absolute left-1/2 top-40  -translate-x-1/2  flex items-center justify-center  text-center font-bold z-10 '>
                <h1 className='text-4xl bg-transparent  backdrop-blur-2xl p-3'>
                    Best service in <br />
                    <span className='text-7xl'>THE WORLD</span>
                </h1>
            </div>






        </div>
    );
};

export default HeroCarousel;