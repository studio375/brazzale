"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useStore } from "@/store/useStore";

export default function ClientHeader({allItems, style}) {
    const ref = useRef(null);
    const lenis = useStore((state) => state.lenis);
    useEffect (() => {   
        if(!lenis) return;  

        const handleScroll = (e) => {
            if (!ref.current) return;
            const scrollPosition = e.animatedScroll;
            if(scrollPosition > 300){
                ref.current.style.transform = `translateX(0)`;
            }else{
                ref.current.style.transform = `translateX(calc(100% + 200px))`; 
            } 
        };
        
        lenis?.on("scroll", handleScroll);
        
    }, [lenis]);
    return (
        <header>
            <div className={`${style.absoluteHeader} ${style.headerContent} absolute-header`}>
                <Link href="/"><Image src="/brazzale_logo.svg" alt="Brazzale" className={style.logo} width={127} height={80}/></Link>
                <div className={style.rightElements}>
                    <div className={`${style.menuContainer} ${style.blurredContainer} blurred-container`}>{allItems}</div>
                    <div className={`${style.langSelector} ${style.blurredContainer} blurred-container`}><span>ITA</span></div>
                </div>
            </div>
            <div className={`${style.fixedHeader} ${style.headerContent} fixed-header`}>
                <Link href="/"><Image src="/brazzale_logo.svg" alt="Brazzale" className={style.logo} width={127} height={80}/></Link>
                <div className={style.rightElements} ref={ref}>
                    <div className={`${style.menuContainer} ${style.blurredContainer} blurred-container`}>MENU</div>
                    <div className={`${style.langSelector} ${style.blurredContainer} blurred-container`}><span>ITA</span></div> 
                </div>
            </div>
        </header>
    );
}