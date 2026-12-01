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

    // useEffect(() => {
    //     const footerBottom = document.querySelector('.footerBottom'); 
        
    //     //animazione logo categoria
    //     const ctx = gsap.context(() => {
    //         var svgLength = document.querySelector('svg #bottom').getTotalLength();
    //         var tml = gsap.timeline({
    //             scrollTrigger: {
    //                 trigger: ref.current,
    //                 start: "bottom 0px",
    //                 end: 'top top',
    //                 endTrigger: footerBottom,
    //                 pin: ref.current,
    //                 refreshPriority: -1,
    //                 //markers: true,
    //                 onEnter: () => {
    //                     gsap.set('svg #top', {opacity: 0});
    //                     gsap.set('svg #bottom', {opacity: 1, strokeDashoffset: svgLength});
    //                     gsap.fromTo('svg #bottom', {strokeDashoffset:svgLength}, {strokeDashoffset: 0, duration: 2.5, ease: 'sine.out'});
    //                 },
    //                 onLeaveBack: () => {
    //                     gsap.set('svg #top', {opacity: 1});
    //                     gsap.set('svg #bottom', {opacity: 0});
    //                 },
    //                 toggleActions: "play none none reverse"
    //             }
    //         });
    //         tml.to(`.${style.logoWrapper}`, {y:"100%", ease:'sine.out', duration: 0.6}, '<')
    //            .to('img', {scale: 0.55, duration: 0.6, top: 20, ease:'sine.out', y:0}, '<')
    //            .to('svg', {y: '0', duration: 0.6, ease:'sine.out'}, '<')
    //     }, ref)

    //     var tml2 = gsap.timeline({
    //         scrollTrigger: {
    //             trigger: `.${style.mediaContainer}`,
    //             start: 'bottom 50%',
    //             end: '+=100%',
    //             scrub:true
    //         }
    //     });
    //     tml2.to(`.${style.mediaContainer}`, {borderBottomLeftRadius: 0, borderBottomRightRadius:0}); 
        
    //     return () => {
    //         if (ctx) ctx.revert();
    //     };
    // }, [ref]);

    return (
        <section className={style.classicHeading}>
            <div className={style.mediaContainer}>{printMedia}</div>
            <h1>{title}</h1>
            {logo && <div className={`${style.logo} absolute bottom-0  z-[2]`} ref={ref}> 
                        <div className={`${style.logoWrapper} relative z-[999] flex translate-y-[2px]`}>
                            <Wave color='#fff' />
                            <Image className="absolute origin-top left-[50%] top-[50%]  transform !-translate-x-[50%] translate-y-[calc(-50%+40px)]" src={logo.url} alt={logo.alt} width={logo.width} height={logo.height} />
                        </div>
                    </div>
            }
        </section>
    );
}   