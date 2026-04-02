import Image from "next/image";
import Link from "next/link";
import { fetchAPI } from "@/helpers/api/fetch-api";

export default async function Home() {
  // Example for api call to Wordpress REST API
  const page = await fetchAPI("pages", {
    slug: "home",
    acf_format: "standard",
    order: "asc",
    per_page: 100,
  });

  return (
    <div className="homePage">
      
    </div>
  );
}
