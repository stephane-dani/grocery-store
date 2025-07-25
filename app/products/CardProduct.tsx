import Image from "next/image";
import { Item as Product } from "../generated/prisma";

const CardProduct = ({ product }: { product: Product }) => {
  return (
    <div className="flex h-60 w-80 border rounded-lg overflow-hidden  items-center justify-center bg-gray-50 hover:bg-gray-100">
      <div>
        <Image
          className="rounded-lg"
          height={200}
          width={300}
          alt=""
          src={`/images/${product.name}.svg`}
        />
      </div>

      <div className="w-full text-center ">
        <p>{product.name} </p> <strong>${product.price.toString()}</strong>
      </div>
    </div>
  );
};

export default CardProduct;
