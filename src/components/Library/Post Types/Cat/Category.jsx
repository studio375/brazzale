import BigText from "../../Big Text/bigText";
import Paragraph from "../../Paragraph/paragraph";
import ClassicHeading from "../../Classic Heading/classicHeading";
import style from "./category.module.scss";
import Gallery from "../../Gallery/gallery";
import Image from "next/image";
import CustomButton from "../../Custom Button/customButton";
import CustomCarousel from "../../Custom Carousel/customCarousel";
import { fetchAPI } from "@/helpers/api/fetch-api";
import ProductsContainer from "../../Products/Section/productsContainer";

export default async function Category({catDetails}) {
    // const catAcf = catDetails.acf;
    // //console.log(catDetails);
    // const dicono = catAcf.dicono_di_noi.map((elem, index) => {
    //     return  <div className={style.cardDicono} key={`${elem.foto.title}_${index}`}>
    //                 <div className={style.top}>
    //                     <div className={style.title}><h3 className="ff2">{elem.titolo}</h3></div>
    //                     <div className={`${style.subtitle} medium-text`}><span className="ff2">{elem.sottotitolo}</span></div>
    //                 </div>
    //                 <Image src={elem.foto.url} width={elem.foto.width} height={elem.foto.height} alt={elem.foto.alt} />
    //                 <CustomButton className={style.btn} Tag="div" text="Scopri cosa dice di noi" /> 
    //             </div>
    // })
    // var products = await fetchAPI('prodotto', {
    //     'categoria': catDetails.id,
    //     'acf_format': 'standard',
    //     '_embed':true
    // });
    // return (
    //     <>
    //         <ClassicHeading media={catAcf.video_testata} title={catDetails.name} logo={catAcf.logo} />
    //         <section id={style.first} className="boxed">    
    //             <div className={style.container}>
    //                 <div className={style.left}><BigText text={catAcf.testo_in_risalto_testata} /></div>
    //                 <div className={style.right}><Paragraph text={catAcf.paragrafo_testata} /></div>
    //             </div>
    //         </section>

    //         <section id={style.second} className={`boxed ${style.products}`}>
    //             <div className={style.container}>
    //                 <ProductsContainer products={products} cat={catDetails} />
    //             </div>
    //         </section>
    //         <section id={style.third} className="boxed">
    //             <div className={style.top}><BigText text={catAcf.testo_in_risalto_galleria} /></div>
    //             <div className={style.bottom}>
    //                 <div className={style.singlePar}><Paragraph text={catAcf.paragrafo_2} /></div>
    //                 <div className={style.singlePar}><Paragraph text={catAcf.paragrafo_3} /></div>
    //             </div>
    //         </section>
    //         <section id={style.fourth} className="boxed">
    //             <Gallery images={catAcf.galleria} />
    //         </section>
    //         <section id={style.fifth} className="boxed">
    //             <div className={style.left}><BigText text='Dicono di noi' Tag="h2" /></div>
    //             <CustomCarousel className="dicono">{dicono}</CustomCarousel>
    //         </section>
    //     </>
    // );
    return <div><BigText text={catDetails.name}/></div>
}