"use client"
import { useEffect, useRef, useState } from 'react';
import style from './customCarousel.module.scss';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';

export default function CustomCarousel({children, bottomElement=null, bottomBoxedClass='', ...props}){
    const ref = useRef(null);
    const [visibleSlides, setVisibleSlides] = useState(1);
    const [totalSlides, setTotalSlides] = useState(10);
    function updateCounter(value){
        setVisibleSlides(value);
    }
    useGSAP(() => {
        if(!ref.current) return;
        const slides = Array.from(ref.current.children);
        setTotalSlides(slides.length-1);
        var firstSlideWidth = slides[0].offsetWidth;
        var tml = gsap.timeline({
            scrollTrigger: {
                trigger: ref.current,
                start: 'top 100px',
                end: `+=${600 * slides.length}`, // distanza totale dello scroll (300px per ogni slide)
                scrub: true,
                pin: ref.current.parentElement,
                refreshPriority: 1,
                onEnter: () => {
                    updateCounter(1);
                },
                onLeaveBack: () => {
                    updateCounter(1);
                }
            }
        });
       
        slides.forEach((slide, i) => {
            //skippo la prima slide e l'ultima "slide" dell'array che sarrebbe l'elemento in bottom (counter o altro specificato)
            if(i>0 && i < slides.length - 1){
                tml.to(slides[0], {marginLeft: `-=${firstSlideWidth}px`, ease: 'power1.out'})
                .to(slide, {minWidth: (firstSlideWidth - 30), ease: 'power1.out', onUpdate: () => {updateCounter(i+1);}}, '<')
                .to(slides[i-1], {scale: 0.7, ease: 'power1.out'}, '<');
            }
        });

        return () => {
            if (tml){
                tml.kill();
            } 
        };

    }, []);
    if(!bottomElement){
        bottomElement = <div className={style.slideCounter}>
            <div className={style.text}>{visibleSlides} / {totalSlides}</div>
            <div className={style.progressBar}>
                <div className={style.progress} style={{width: `${visibleSlides/totalSlides*100}%`}}></div>
            </div>
        </div>;
    }
    return <div {...props} ref={ref} className={`${style.customCarouselSection} ${props.className}`}>
        {children}
        <div className={`${style.bottomElement} ${bottomBoxedClass}`}>{bottomElement}</div>
    </div>
}