"use client"
import { useEffect, useRef } from 'react';
import style from './customCarousel.module.scss';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';

export default function CustomCarousel({children, ...props}){
    const ref = useRef(null);
    useGSAP(() => {
        if(!ref.current) return;

        const slides = Array.from(ref.current.children);
        var timelineScroll = slides.reduce((total, slide) => {
            return total += slide.offsetWidth; 
        }, 0)
        var slidesToAnimate = slides.filter((slide, index) => {
            return index>0
        });
        var firstSlideWidth = slides[0].offsetWidth;
        var tml = gsap.timeline({
            scrollTrigger: {
                trigger: ref.current,
                start: 'top 100px',
                end: `+=${600 * slides.length}`, // distanza totale dello scroll (300px per ogni slide)
                scrub: true,
                //markers: true,
                pin: ref.current.parentElement,
                refreshPriority: 1
            }
        });
        // slidesToAnimate.forEach((slide, i) => {
        //     tml.to(slide, {marginLeft: `-=${firstSlideWidth + 30}px`,ease: 'none',opacity: 1,minWidth: (firstSlideWidth - 20)});
        // });
        slidesToAnimate.forEach((slide, i) => {
            tml.to(slides[0], {marginLeft: `-=${firstSlideWidth}px`, ease: 'power1.out'})
               .to(slide, {minWidth: (firstSlideWidth - 30), ease: 'power1.out'}, '<')
               .to(slides[i], {scale: 0.7, ease: 'power1.out'}, '<');
        });

        console.log(tml.scrollTrigger);
        
        return () => {
            if (tml){
                tml.kill();
            } 
        };

    }, []);
    return <div {...props} ref={ref} className={`${style.customCarouselSection} ${props.className}`}>
        {children}
    </div>
}