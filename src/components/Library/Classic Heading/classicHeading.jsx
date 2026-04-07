import Video from "../Video/Video";
import Image from "next/image";
import style from "./classicHeading.module.scss";

export default function ClassicHeading({media, title}) {
    console.log(media);
    var printMedia = null;
    switch (media.type) {
        case 'video':
            printMedia = <Video src={media.url} />;
            break;
        case 'image':
            printMedia = <Image src={media.url} alt={media.alt} width={media.width} height={media.height} />;
            break;
        default:
            return null;
            break;
    }   
    return (
        <section className={style.classicHeading}>
            {printMedia}
            <h1>{title}</h1>
        </section>
    );
}   