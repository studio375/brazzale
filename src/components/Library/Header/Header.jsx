import { fetchAPI } from "@/helpers/api/fetch-api";
import Link from "next/link";
import style from "./header.module.scss";
import Image from "next/image";

export async function Header() {
  // Example for api call to Wordpress REST API
  const menu_items = await fetchAPI("menu-items", {
    'name': 'Main Menu',
  });
  console.log(menu_items)
  var allItems = menu_items.map((item) => {
    return (<div className={style.singleItem} key={item.id}><Link href={item.url}>{item.title.rendered}</Link></div>);
  });

  return (
    <header className={style.siteHeader}>
      <Link href="/"><Image src="/brazzale_logo.svg" alt="Brazzale" className={style.logo} width={127} height={80}/></Link>
      <div className={`${style.menuContainer} ${style.blurredContainer}`}>{allItems}</div>
      <div className={`${style.langSelector} ${style.blurredContainer}`}><span>ITA</span></div>
    </header>
  );
}