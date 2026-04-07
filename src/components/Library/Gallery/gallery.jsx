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
        var allSlides = Array.from(gall.current.children);
        var tml = gsap.timeline({
            scrollTrigger: {
                trigger: gall.current,
                start: 'top 0%',  
                end: `+=${allSlides.length * 300}px`,  
                scrub: true,
                markers: true,
                pin: true,
            }
        });   
              
        tml.to(gall.current.children, {left: (i) => gallerySteps.left[i], ease: 'power4.out'}, (i) => i*0.2)
           .to(gall.current.querySelectorAll('img'), {scale: (i) => gallerySteps.scale[i], ease: 'power4.out'}, (i) => i*0.2);
        
        return () => {
            if (tml) tml.kill();
        };
    }, []);

    
    var scale = 1.2;
    var index = 100;
    var left = 0;
    var printImages = images.map((image, i) => {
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
            <div className={style.singleImage} key={image.ID} style={inlineStyle}>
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