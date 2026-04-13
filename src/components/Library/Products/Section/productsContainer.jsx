import ProductCard from "../Card/productCard";
import style from '../productsContainer.module.scss';
import Image from "next/image";

export default function ProductsContainer({products, cat}){
    var imageSlots = (4 - products.length % 4) % 4; // Calcola il numero di slot vuoti necessari per completare la riga
    switch(imageSlots){
        case 3:
            products[0].hasImageBefore = {slots: 2};
            products[(products.length - 1)].hasImageBefore = {slots: 1};
        case 2:
            products[0].hasImageBefore = {slots: 2};
        case 1:
            products[0].hasImageBefore = {slots: 1};
    }
    console.log(products);
    var printProducts = products.map(prod => {
        if(prod.hasImageBefore){
            var img = cat.acf.immagini_sezione_prodotto[0];
            return <>
                <Image src={img.url} width={img.width} height={img.height} alt={img.alt} className={`${style.imageSlot} ${style.singleCol}`} data-slots={prod.hasImageBefore.slots} key={`empty_before_${prod.id}`} />
                <ProductCard key={prod.id} product={prod} className={style.singleCol}/>
            </>;
        }
        return <ProductCard key={prod.id} product={prod} className={style.singleCol}/>;
    });
    return <div className={style.productContainer}>
        {printProducts}
    </div>
}