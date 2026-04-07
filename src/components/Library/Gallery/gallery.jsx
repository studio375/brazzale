"use client";
import Image from "next/image";
import style from "./gallery.module.scss";
import { useEffect, useRef } from "react";
import {gsap} from "@/lib/gsap";

export default function Gallery({images}) {

    var gall = useRef(null);
    var gallerySteps = {
        left: ['-50%', '0%', '35%', '50%'],
        scale: [0.6, 1, 0.8, 0.6],
    }
    useEffect(() => {       
        const slides = Array.from(gall.current.children);
        
        const total = slides.length;
        const spacing = 35; // distanza tra slide (%)
        const loopWidth = spacing * total;
        const timelineScroll = spacing * (total - 3); // distanza totale della timeline (-3 perchè le prime 3 slide sono già visibili all'inizio)

        // posizione iniziale
        gsap.set(slides, {
            left: (i) => `${i * spacing}%`,
            opacity: 1,
        });

        const tml = gsap.timeline({
            scrollTrigger: {
                trigger: gall.current,
                start: 'top top',
                end: `+=${300 * total}`, // distanza totale dello scroll (300px per ogni slide)
                scrub: true,
                pin: true,
            }
        });

        tml.to(slides, {
            left: (i) => `-=${timelineScroll}%`,
            ease: 'none',
            opacity: 1,
            onUpdate: () => {
                slides.forEach((slide, i) => {
                    let v = parseFloat(slide.style.left);
                    var dist = Math.abs(v);
                    dist = Math.min(dist, loopWidth - dist);
                    const scale = gsap.utils.clamp(0.6, 1, 1 - dist / 170); //170 è il numero che permette di scalare a 0.8 la seconda slide che altrimenti sarebbe a 0.6, se si vuole scalare di più o di meno basta modificare questo numero
                    const img = slide.querySelector('img');
                    gsap.set(img, { scale });

                    //console.log(v);
                    if (v >= 0) {
                        gsap.set(slide, { opacity: 1 });
                    }
                    //console.log('pluto');
                    gsap.set(slide, { opacity: gsap.utils.clamp(0, 1, 1 + v / 20) });
                })
            },
        });

        return () => {
            if (tml) tml.kill();
        };
    }, []);

    
    var scale = 1.2;
    var index = 100;
    var left = 0;
    var printArray = [...images, images[0], images[1]];
    var printImages = printArray.map((image, i) => {
        scale -= 0.2;
        switch (i) {
            case 0:
                left = 0;
                break;
            case 1:
                left = 35;
                break;
            case 2:
                left = 50;
                break;
            default:
                left = 100;
                break;
        }
        var inlineStyle = {
            left: `${left}%`,
            zIndex: index--,
        }
        return (    
            <div className={style.singleImage} data-index={i} key={image.id+'_'+i} style={inlineStyle}>
                <Image src={image.url} alt={image.alt} width={image.width} height={image.height} style={{scale}} />
            </div>
        );
    });
    return (
        <div className={style.gallery} ref={gall}>
            {printImages}
        </div>
    );
}