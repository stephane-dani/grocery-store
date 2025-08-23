import { prisma } from "@/prisma/client";

import Image from "next/image";
import Description from "./Description";
import CartButton from "./CartButton";

type Props = {
  params: Promise<{ id: string }>;
};

const ProductDetailPage = async ({ params }: Props) => {
  const id = parseInt((await params).id);
  const product = await prisma.item.findFirst({ where: { id: id } });
  return (
    <div className="p-24 flex gap-36">
      <Image
        height={200}
        width={300}
        src={
          product?.name ? `/images/${product.name}.svg` : "/images/no image.svg"
        }
        alt={product?.name || ""}
      />
      <div className="pt-16">
        <div className="mb-3">
          <h1 className="text-left text-3xl font-extrabold font-serif text-gray-500 tracking-tight text-balance">
            {product?.name}
          </h1>
          <h2 className="text-left text-xl font-bold text-gray-800 tracking-tight text-balance">
            {product?.price.toString()} $
          </h2>
        </div>
        <Description />

        <div className="mt-6">
          <CartButton product={product!} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
