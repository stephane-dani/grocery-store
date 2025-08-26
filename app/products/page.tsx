import FilterProducts from "./FilterProducts";
import ProductList from "./ProductList";
import { prisma } from "@/prisma/client";

type Props = {
  searchParams: Promise<{ query: string }>;
};

const ProductsPage = async ({ searchParams }: Props) => {
  const cat = (await searchParams).query;
  const categories = await fetchCategories();
  const category = categories.find((c) => c.name === cat);

  const products = await fetchProducts(category?.id);

  return (
    <>
      <div>ProductsPage</div>
      <FilterProducts categories={categories} />
      <ProductList products={products} />
    </>
  );
};

export default ProductsPage;

const fetchProducts = async (id: number | undefined) => {
  const products = await prisma.item.findMany({
    where: { categoryId: id },
  });

  return products.map((product) => ({
    ...product,
    price: product.price.toNumber(),
  }));
};

const fetchCategories = async () => await prisma.category.findMany();
