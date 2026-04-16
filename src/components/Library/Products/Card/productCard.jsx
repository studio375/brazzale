"use client"
import parse from "html-react-parser";
import style from '../productsContainer.module.scss';
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({product, ...props}){
    var media = product._embedded["wp:featuredmedia"][0];
    var printPesi = product._embedded["wp:term"][2].map((elem) => {
        return <div className={`${style.singlePeso} singlePeso`} key={`${elem.id}`}><span>{elem.name}</span><span className={`${style.divisor} divisor`}>|</span></div>;
    });
    var catSlug = product._embedded["wp:term"][0][0].slug;

    return  <div {...props} className={`${style.productCard} productCard ${props?.className}`}>
                <Link href={`/${catSlug}/${product.slug}`}>
                    <Image src={media?.source_url} width={media?.media_details.width} height={media?.media_details.height} alt={media?.alt_text || parse(product.title?.rendered)} />
                    <span className="medium-text ff2">{parse(product.title?.rendered)}</span>
                    <div className={`${style.pesi} pesi`}>{printPesi}</div>
                </Link>
            </div>;
}