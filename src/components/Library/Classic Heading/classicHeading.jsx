"use client";
import Video from "../Video/Video";
import Image from "next/image";
import style from "./classicHeading.module.scss";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useRef, useEffect } from "react";
import Wave from "./wave";

export default function ClassicHeading({media, title, logo = null}) {
    console.log(media);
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
        var tml = gsap.timeline({
            scrollTrigger: {
                trigger: ref.current,
                start: "top 20px",
                end: 'top top',
                endTrigger: ".footerBottom",
                pin: ref.current,
                pinType: 'transform',
                invalidateOnRefresh: true,
                refreshPriority: -1,
                onLeaveBack: () => {
                    tml.reverse();
                }
            }
        });
        tml.to(ref.current.children, {scale: 0.7, duration: 0.3}); 
        return () => {
            if (tml) tml.kill();
        };
    }, [ref]);

    return (
        <section className={style.classicHeading}>
            <div className={style.mediaContainer}>{printMedia}</div>
            <h1>{title}</h1>
            {logo && <div className={style.logo}><div className={style.logoWrapper} ref={ref}><Wave color='#fff' /><Image src={logo.url} alt={logo.alt} width={logo.width} height={logo.height} /></div></div>}
        </section>
    );
}   