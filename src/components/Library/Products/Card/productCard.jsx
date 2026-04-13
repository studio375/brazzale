import parse from "html-react-parser";
import style from '../productsContainer.module.scss';
import { fetchAPI } from "@/helpers/api/fetch-api";
import Image from "next/image";
import Link from "next/link";
export default async function ProductCard({product, ...props}){
    console.log(product.peso);
    var media = await fetchAPI(`media/${product.featured_media}`);
    var printPesi = product.peso.map(async (elem, index) => {
        var peso = await fetchAPI(`peso/${elem}`);
        return <div className={style.singlePeso}><span key={`${peso.id}`}>{peso.name}</span><span className={style.divisor}>|</span></div>;
    });

    return  <div {...props} className={`${style.productCard} ${props?.className}`}>
                <Link href={product.slug}>
                    <Image src={media?.source_url} width={media?.media_details.width} height={media?.media_details.height} alt={media?.alt_text || parse(product.title?.rendered)} />
                    <span className="medium-text ff2">{parse(product.title?.rendered)}</span>
                    <div className={style.pesi}>{printPesi}</div>
                </Link>
            </div>;
}