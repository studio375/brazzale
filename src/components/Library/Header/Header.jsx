import { fetchAPI } from "@/helpers/api/fetch-api";
import Link from "next/link";
import style from "./header.module.scss";
import ClientHeader from "./ClientHeader";


export async function Header() {
  // Example for api call to Wordpress REST API
  const menu_items = await fetchAPI("menu-items", {
    'name': 'Main Menu',
  });
  console.log(menu_items)
  var allItems = menu_items?.map((item) => {
    return (<div className={style.singleItem} key={item.id}><Link href={item.url}>{item.title.rendered}</Link></div>);
  });

  return (
    <header className={style.siteHeader} id="masthead">
      <ClientHeader allItems={allItems} style={style} />
    </header>
  );
}