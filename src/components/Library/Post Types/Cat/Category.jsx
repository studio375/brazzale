import BigText from "../../Big Text/bigText";
import Paragraph from "../../Paragraph/paragraph";
import ClassicHeading from "../../Classic Heading/classicHeading";
import style from "./category.module.scss";
import Gallery from "../../Gallery/gallery";

export default function Category({catDetails}) {
    const catAcf = catDetails.acf;
    console.log(catAcf);
    return (
        <>
            <ClassicHeading media={catAcf.video_testata} title={catDetails.name} logo={catAcf.logo} />
            <section id={style.first} className="boxed">    
                <div className={style.container}>
                    <div className={style.left}><BigText text={catAcf.testo_in_risalto_testata} /></div>
                    <div className={style.right}><Paragraph text={catAcf.paragrafo_testata} /></div>
                </div>
            </section>

            <section id={style.second} className={`boxed ${style.products}`}>
                <div className={style.container}>
                    sezione prodotti
                </div>
            </section>
            <section id={style.third} className="boxed">
                <div className={style.top}><BigText text={catAcf.testo_in_risalto_galleria} /></div>
                <div className={style.bottom}>
                    <div className={style.singlePar}><Paragraph text={catAcf.paragrafo_2} /></div>
                    <div className={style.singlePar}><Paragraph text={catAcf.paragrafo_3} /></div>
                </div>
            </section>
            <section id={style.fourth} className="boxed">
                <Gallery images={catAcf.galleria} />
            </section>
        </>
    );
}