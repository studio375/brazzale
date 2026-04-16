import React from "react";
import ProductCard from "../Card/productCard";
import style from '../productsContainer.module.scss';
import Image from "next/image";

export default function ProductsContainer({products, tax}){
    var imageSlots = (4 - products.length % 4) % 4; // Calcola il numero di slot vuoti necessari per completare la riga
    var localProducts = products.map(p => ({ ...p }));
    switch(imageSlots){
        case 3:
            localProducts[0].hasNearImage = {slots: 2, position: 'before'};
            localProducts[(localProducts.length - 1)].hasNearImage = {slots: 1, position: 'after'};
            break;
        case 2:
            localProducts[0].hasNearImage = {slots: 2, position: 'before'};
            break;
        case 1:
            localProducts[0].hasNearImage = {slots: 1, position: 'after'};
            break;
        case 0:
            if(localProducts.length >= 16){
                localProducts[0].hasNearImage = {slots: 2, position: 'before'};
                localProducts[11].hasNearImage = {slots: 2, position: 'after'};
            }
            break;
    }
    var printProducts = localProducts.map(prod => {
        if(prod.hasNearImage){
            var imgs = tax.acf.immagini_sezione_prodotto.filter((image) => {
                if(prod.hasNearImage.slots == 1)
                    return (image.height >= image.width);
                else
                    return (image.width > image.height);
            });
            if(imgs.length == 0) imgs = tax.acf.immagini_sezione_prodotto;
            var img = imgs[Math.floor(Math.random() * imgs.length)];
            return <React.Fragment key={`mix_${prod.id}`}>
                {prod.hasNearImage.position == 'before' && <Image src={img.url} width={img.width} height={img.height} alt={img.alt} className={`${style.imageSlot} ${style.singleCol}`} data-slots={prod.hasNearImage.slots} key={`empty_before_${prod.id}`} />}
                <ProductCard key={prod.id} product={prod} className={style.singleCol}/>
                {prod.hasNearImage.position == 'after' && <Image src={img.url} width={img.width} height={img.height} alt={img.alt} className={`${style.imageSlot} ${style.singleCol}`} data-slots={prod.hasNearImage.slots} key={`empty_after_${prod.id}`} />}
            </React.Fragment>;
        }
        return <ProductCard key={prod.id} product={prod} className={style.singleCol}/>;
    });
    return <div className={style.productContainer}>
        {printProducts}
    </div>
}