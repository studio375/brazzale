import { fetchAPI } from "@/helpers/api/fetch-api";
import Link from "next/link";

export async function Header() {
  // Example for api call to Wordpress REST API
  const menu_items = await fetchAPI("menu-items", {
    'name': 'Main Menu',
  });
  var allItems = menu_items.map((item) => {
    return (<div className="single" key={item.id}><Link href={item.url}>{item.title.rendered}</Link></div>);
  });

  return (
    <div>
      {allItems}
    </div>
  );
}