import BigText from "@/components/Library/Big Text/bigText";
import { fetchAPI, resolveSlug } from "@/helpers/api/fetch-api";
import { notFound } from "next/navigation";
import style from './product.module.scss';
import Image from "next/image";
import parse from "html-react-parser";
import Paragraph from "@/components/Library/Paragraph/paragraph";
import CustomButton from "@/components/Library/Custom Button/customButton";
import Carousel from "@/components/Library/Carousel/carousel";
import CustomCarousel from "@/components/Library/Custom Carousel/customCarousel";
import ButtonDots from "@/components/Library/Button Dots/buttonDots";
import Wave from "@/components/Library/Classic Heading/wave";

export default async function Page({params}) {
    const {slug, product} = await params;
    const prodotto = await fetchAPI('prodotto', {
        slug: product,
        acf_format: "standard",
        _embed: true
    });
    var cat = await fetchAPI('categoria', {
        slug: slug,
        acf_format: 'standard'
    });
    if(!prodotto || !cat) notFound();   
   
    //gallery / immagine iniziale
    const img = prodotto._embedded['wp:featuredmedia']; //thumbnail
    var gallery = prodotto.acf.galleria_prodotto?img.concat(prodotto.acf.galleria_prodotto):img;
    gallery = gallery.map(elem => {
        return {
            type: 'image',
            img: elem
        };
    });
    
    //pesi
    const pesi = prodotto._embedded["wp:term"][2]; //pesi
    var printPesi = pesi.map((elem) => {
        return <div className={`flex items-center justify-start last:[&>.divisor]:hidden`} key={`${elem.id}`}><span>{elem.name}</span><span className={`divisor mx-1 block`}>|</span></div>;
    });

    //brand + altri loghi
    var brand = prodotto._embedded["wp:term"][1][0]; 
    var logoBrand = brand.logo_completo;
    var altri_loghi = prodotto.acf.altri_loghi;

    //seconda sezione immagini + scheda nut.
    var imgSx = prodotto.acf.immagine_sx;
    var imgDx = prodotto.acf.immagine_dx;
    var schedaNutrizionale = [
        {label: 'Energia', val: prodotto.acf.energia},
        {label: 'Proteine', val: prodotto.acf.proteine},
        {
            type: 'multiple',
            values: [
                {label: 'Carboidrati', val: prodotto.acf.carboidrati},
                {label: 'di cui zuccheri', val: prodotto.acf.di_cui_zuccheri}
            ]
        },
        {
            type: 'multiple',
            values: [
                {label: 'Grassi', val: prodotto.acf.grassi},
                {label: 'di cui acidi grassi saturi', val: prodotto.acf.di_cui_acidi_grassi_saturi}
            ]
        },
        {label: 'Sale', val: prodotto.acf.sale},
        {label: `Mat. Grassa ${prodotto.acf.mat_grassa}%`, val:''}
    ];
    var printScheda = schedaNutrizionale.map((row, index) => {
        if(row.type && row.type == 'multiple'){
            return <div className={`${style.singleRow} ${style.multiple}`} key={`row_${index}`}>
                <div className={style.label}>
                    <div className={style.main}><span>{row.values[0].label}</span></div>
                    <div className={style.sub}><span>{row.values[1].label}</span></div>
                </div>
                <div className={style.value}>
                    <div className={style.main}><span>{parse(row.values[0].val)}</span></div>
                    <div className={style.sub}><span>{parse(row.values[1].val)}</span></div>
                </div>
            </div>
        }
        return  <div className={style.singleRow} key={`row_${index}`}>
                    <div className={style.label}><span>{parse(row.label)}</span></div>
                    <div className={style.value}><span>{parse(row.val)}</span></div>
                </div>
    })

    //correlati
    var imgCorrelati = prodotto.acf.immagine_prodotti_correlati;
    var slides = prodotto.acf.prodotti_correlati && await Promise.all(prodotto.acf.prodotti_correlati.map(async function (prod){
        var product = await fetchAPI('prodotto', {
            slug: prod.post_name,
            acf_format: "standard",
            _embed: true
        });
        return {
            type:'product-card',
            product: product
        };
    }));
    
    //ricette
    var ricette = await fetchAPI('ricetta', {
        acf_format: 'standard',
        _embed: true,
        meta_query: {
            relation: 'AND',
            queries: [
                {
                    key: 'prodotti_di_riferimento',
                    value: `${prodotto.id}`,
                    compare: 'LIKE'
                }
            ]
        }
    });

    // const format = await getFormatter();
    const printRicette = ricette.map(elem => {
        var img = elem._embedded['wp:featuredmedia'][0];
        // const dateTime = new Date(elem.date);  
        // format.dateTime(dateTime, {day:'numeric', month: 'numeric', year: 'numeric'})
        const dateFormatted = new Date(elem.date).toLocaleDateString("it-IT", {day: "2-digit",month: "2-digit",year: "numeric"}).replaceAll("/", ".");
        return <div className={`flex items-start flex-col`} key={elem.id}>
            <div className={`relative`}><h2 className={`!text-[var(--color-secondary)]`}>{elem.title.rendered}</h2></div>
            <div className={`mt-19 mb-1`}><span>{dateFormatted}</span></div>
            <Image className="rounded-[10px] rounded-br-[70px]" src={img.source_url} width={img.media_details.width} height={img.media_details.height} alt={img.alt_text} />
        </div>
    })

    return <>
        <section id={style.heading} className={`boxed relative w-full gradient pt-26 pb-12 flex items-center rounded-bl-[var(--site-radius)] rounded-br-[var(--site-radius)]`}>
            <div className={`w-[30%] flex flex-col items-start`}>
                {/* Logo principale brand */}
                <Image src={logoBrand.url} width={logoBrand.width} height={logoBrand.height} alt={logoBrand.alt || brand.name} />
                {
                    altri_loghi && altri_loghi.map(elem => {
                        return <Image key={elem.id} className={`mt-2`} src={elem.url} width={elem.width} height={elem.height} alt={elem.alt || brand.name} />
                    })
                }
                <h1 className="block !mt-5 text-[var(--main-color)]">{parse(prodotto.title.rendered)}</h1>
                <div className={`flex items-center justify-start mt-[75px]`}>{printPesi}</div>
            </div>
            <div className={style.center}><Carousel slides={gallery} /></div>
            <div className={style.right}>
                <Paragraph text={prodotto.acf.testo_colonna_dx}/>
                {prodotto.acf.vegetarian_society_approved && <Image className={style.vegetarian} src="/vegetarian-society.png" width="110" height="65" alt="Vegetarian Society Approved" />}
            </div>
            <div className={style.bottom}><div className={style.wrapper}><Wave color='#fff' /><ButtonDots direction="bottom" color="#023B7C"/></div></div>
        </section>
        <section id={style.first} className={`big-boxed`} style={{backgroundImage: `url(${(prodotto.acf.immagine_filigrana)?prodotto.acf.immagine_filigrana?.url:''})`}}>
            <div className={style.left}>{imgSx && <Image src={imgSx.url} width={imgSx.width} height={imgSx.height} alt={imgSx.alt} />}</div>
            <div className={style.center}>
                <div className={style.top}>
                    <h2>Ingredienti</h2>
                    <Paragraph className={style.par} text={prodotto.acf.label_ingredienti}/>
                    <CustomButton link={prodotto.acf.scheda_pdf.url} text={'Scheda PDF'} target={'_blank'} />
                </div>
                <div className={style.bottom}>
                    <h2>Dichiarazione nutrizionale</h2>
                    <div className={style.scheda}>{printScheda}</div>
                </div>
            </div>
            <div className={style.right}>{imgDx && <Image src={imgDx.url} width={imgDx.width} height={imgDx.height} alt={imgDx.alt} />}</div>
        </section>
        <section id={style.second}>
            <div className={style.left}>{imgCorrelati && <Image src={imgCorrelati.url} width={imgCorrelati.width} height={imgCorrelati.height} alt={imgCorrelati.alt} />}</div>
            <div className={style.right}>
                <div className={style.title}><h2 className="italic">Potrebbe interessarti</h2></div>
                {slides && <Carousel slides={slides} />}
            </div> 
        </section>
        <section id={style.third}>
            <CustomCarousel className={`big-boxed`} bottomElement={<CustomButton link={'#'} text={'Vedi tutte le ricette'} dotsDirection="right" />} bottomBoxedClass="big-boxed">{printRicette}</CustomCarousel>
        </section>
    </>;
}