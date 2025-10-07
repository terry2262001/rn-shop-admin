'use server';
import { CreateCategorySchemaServer } from './../app/admin/categories/create-category.schema';
import { CategoriesWithProductsResponse } from '@/app/admin/categories/categories.types';
import { createClient } from '@/supabase/server';
import slugify from 'slugify';


export const getCategoriesWithProducts = async (): Promise<CategoriesWithProductsResponse> => {
    const supabase =  await createClient();
    const {data, error} = await supabase
    .from('category')
    .select('* , products:product(*)')
    .overrideTypes<CategoriesWithProductsResponse, {merge: false}>();
    if (error) throw new Error(`Error fetching categories: ${error.message}`);
    return data || [];
}

export const imageUploadHandler = async (formData: FormData) => {
  if (!formData) return;
  const fileEntry = formData.get("file");
  if (!(fileEntry instanceof File)) throw new Error("Expected a file");
  const fileName = fileEntry.name;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.storage
      .from("app-images")
      .upload(fileName, fileEntry, {
        cacheControl: "3600",
        upsert: false,
      });
      if (error) {
        console.log("ERROR UPLOADING IMAGE", error);
        throw new Error(error.message);
      }
      const {
        data: { publicUrl },
      } =  supabase.storage.from("app-images").getPublicUrl(data.path);
        return publicUrl; 
  } catch (error) {
    console.log("ERROR UPLOADING IMAGE", error);
    throw new Error("Error uploading image");
  }
};

export const createCategory = async ({
  imageUrl,
  name,
}: CreateCategorySchemaServer) => {
  const supabase = await createClient()
  const slug = slugify(name, {lower: true})
  const {data, error} = await supabase.from('category').insert({
    name,
    imageUrl,
    slug,
  });
  if (error)  throw new Error(`Error creating category: ${error.message}`);
  return data;
};