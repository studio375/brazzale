"use client";
import Video from "../Video/Video";
import Image from "next/image";
import style from "./classicHeading.module.scss";
import { gsap } from "@/lib/gsap";
import { useRef, useEffect } from "react";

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
                end: "+=2000px",
                pin: ref.current,
                markers: true
            }
        })
    }, [ref]);

    return (
        <section className={style.classicHeading}>
            <div className={style.mediaContainer}>{printMedia}</div>
            <h1>{title}</h1>
            {logo && <div className={style.logo}><Image ref={ref} src={logo.url} alt={logo.alt} width={logo.width} height={logo.height} /></div>}
        </section>
    );
}   