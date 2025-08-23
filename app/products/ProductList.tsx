import { Item as Product } from "../generated/prisma";
import CardProduct from "./CardProduct";

const ProductList = ({ products }: { products: Product[] }) => {
  return (
    <>
      <div className="grid grid-cols-3 gap-4 mt-14">
        {products?.map((product) => (
          <CardProduct product={product} key={product.id} />
        ))}
      </div>
    </>
  );
};

export default ProductList;
