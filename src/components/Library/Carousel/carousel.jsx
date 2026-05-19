"use client"
import React, { useEffect, useRef, useState } from 'react';
import { Navigation, Pagination} from 'swiper/modules';
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import ProductCard from '../Products/Card/productCard';
import ButtonDots from '../Button Dots/buttonDots';

export default function Carousel({slides, ...props}){
    const swiperRef = useRef(null);
    const [currentSlide, setCurrentSlide] = useState(1);
    const prev = useRef(null);
    const next = useRef(null);
    return <div className='carousel-container relative'>
        <div className="carousel-nav absolute top-[100%] left-[50%] translate-x-[-50%] translate-y-[50%] flex items-center gap-1 z-[99]">
            <div ref={prev} className='prev opacity-40 arrow cursor-pointer' onClick={() => swiperRef.current.slidePrev()}><ButtonDots direction='left'/></div>
            <div className='number unselectable w-5 text-center font-bethany text-[#747372]'>{currentSlide} / {slides?.length}</div>
            <div ref={next} className='next arrow cursor-pointer' onClick={() => swiperRef.current.slideNext()}><ButtonDots /></div>
        </div>
        <Swiper 
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={() => {
                    prev.current.style.opacity = 1;
                    next.current.style.opacity = 1;
                    var newSlide = swiperRef.current.activeIndex + 1;
                    setCurrentSlide(newSlide);
                    if(newSlide == slides.length){
                        next.current.style.opacity = 0.4;
                    }
                    if(newSlide == 1){
                        prev.current.style.opacity = 0.4;
                    }
                }
            }
            slidesPerView={1} 
            navigation={false} 
            {...props}
           >
            {
                slides.map(slide => {
                    if(slide.type == 'image'){
                        var img = slide.img;
                        return <SwiperSlide><Image src={img.url || img.source_url} width={img.width || img.media_details.width} height={img.height || img.media_details.height} alt={img.alt || img.alt_text || img.title}/></SwiperSlide>
                    }
                    if(slide.type == 'product-card'){
                        return <SwiperSlide><ProductCard product={slide.product} /></SwiperSlide>
                    }   
                })
            }
        </Swiper>
    </div>;
}