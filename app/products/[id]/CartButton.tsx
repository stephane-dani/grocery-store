"use client";
import { Item as Product } from "@/app/generated/prisma";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import React from "react";

type Props = {
  product: Product;
};

const CartButton = ({ product }: Props) => {
  const { getItem, addItem, removeItem } = useCart();
  const item = getItem(product);

  if (!item)
    return (
      <Button
        onClick={() => {
          addItem(product);
        }}
        className="bg-sky-600 hover:bg-sky-500"
      >
        Add product
      </Button>
    );
  else
    return (
      <div className="flex">
        <Button
          onClick={() => removeItem(product)}
          className="w-10 bg-red-600 hover:bg-red-500"
        >
          -
        </Button>
        <p className="px-3 py-1.5">{item.quantity}</p>
        <Button
          onClick={() => addItem(product)}
          className="w-10 bg-sky-600 hover:bg-sky-500"
        >
          +
        </Button>
      </div>
    );
};

export default CartButton;
