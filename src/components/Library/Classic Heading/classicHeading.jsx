"use client";
import Video from "../Video/Video";
import Image from "next/image";
import style from "./classicHeading.module.scss";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useRef, useEffect } from "react";
import Wave from "./wave";

export default function ClassicHeading({media, title, logo = null}) {
    var printMedia = null;
    var ref = useRef(null);
    switch (media.type) {
        case 'video':
            printMedia = <Video src={media.url} />;
            break;
        case 'image':
            printMedia = <Image src={media.url} alt={media.alt} width={media.width} height={media.height} />;
            break;
        default:
            return null;
            break;
    }   

    useEffect(() => {
        const footerBottom = document.querySelector('.footerBottom'); 
        
        const ctx = gsap.context(() => {
            var svgLength = document.querySelector('svg #top').getTotalLength();
            console.log(svgLength);
            var tml = gsap.timeline({
                scrollTrigger: {
                    trigger: ref.current,
                    start: "bottom 0px",
                    end: 'top top',
                    endTrigger: footerBottom,
                    pin: ref.current,
                    pinType: 'transform',
                    invalidateOnRefresh: true,
                    refreshPriority: -1,
                    //markers: true,
                    onEnter: () => {
                        gsap.set('svg #top', {opacity: 0});
                        gsap.set('svg #bottom', {opacity: 1});
                    },
                    onLeaveBack: () => {
                        gsap.set('svg #top', {opacity: 1});
                        gsap.set('svg #bottom', {opacity: 0, strokeDashoffset: svgLength});
                        tml.reverse();
                    }
                }
            });
            tml.to(`.${style.logoWrapper}`, {y:"100%", duration: 0.3})
               .to('img', {scale: 0.55, duration: 0.6, top: 20, y:0, ease: 'none'}, '<')
               .to('svg', {y: '0', duration: 0.6, onComplete: () => {
                    gsap.to('svg #bottom', { strokeDashoffset: 0, duration: 2.5s});
               }}, '<');

        }, ref)
        
        return () => {
            if (ctx) ctx.revert();
        };
    }, [ref]);

    return (
        <section className={style.classicHeading}>
            <div className={style.mediaContainer}>{printMedia}</div>
            <h1>{title}</h1>
            {logo && <div className={style.logo} ref={ref}><div className={style.logoWrapper}><Wave color='#fff' /><Image src={logo.url} alt={logo.alt} width={logo.width} height={logo.height} /></div></div>}
        </section>
    );
}   