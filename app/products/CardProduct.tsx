import Image from "next/image";
import { Item as Product } from "../generated/prisma";
import Link from "next/link";

const CardProduct = ({ product }: { product: Product }) => {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="flex h-60 w-80 border rounded-lg overflow-hidden  items-center justify-center bg-gray-50 hover:bg-gray-100">
        <div>
          <Image
            role="img"
            className="rounded-lg hover:cursor-pointer"
            height={200}
            width={300}
            alt={product.name}
            src={
              product.name
                ? `/images/${product.name}.svg`
                : "/images/no image.svg"
            }
          />
        </div>

        <div className="w-full text-center ">
          <p>{product.name} </p> <strong>${product.price.toString()}</strong>
        </div>
      </div>
    </Link>
  );
};

export default CardProduct;
