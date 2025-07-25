import CardProduct from "./CardProduct";

import { prisma } from "@/prisma/client";

const ProductList = async () => {
  const products = await prisma.item.findMany();
  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {products?.map((product) => (
          <CardProduct product={product} key={product.id} />
        ))}
      </div>
    </>
  );
};

export default ProductList;
