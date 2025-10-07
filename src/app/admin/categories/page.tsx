import { getCategoriesWithProducts } from "@/actions/categories"
import CategoryPageComponent from "./page-component"
export default async function Categories() {
    //Fetch categories from supabase
    const categories = await getCategoriesWithProducts();
    console.log('CATEGORIES', categories);
    return <CategoryPageComponent categories={categories} />
}