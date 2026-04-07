import Category from "@/components/Library/Post Types/Cat/Category";
import { resolveSlug } from "@/helpers/api/fetch-api";
import { notFound } from "next/navigation";

export default async function Page({params}) {
    const {slug} = await params;
    const result = await resolveSlug(slug);
    if(!result.data || result.data.status === 404) notFound();
    
    switch (result.type) {
        case 'categoria':
            return <Category catDetails={result.data} />;
            break;
        default:
            notFound();
            break;
    }
}