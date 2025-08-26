"use client";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCart } from "@/hooks/useCart";
import CartButton from "../products/[id]/CartButton";

const ShopingCartTable = () => {
  const { getItems } = useCart();
  const items = getItems();
  const totalPriceOfAllItems = items.reduce((acc, current) => {
    return (acc = acc + current.product.price * current.quantity);
  }, 0);

  if (items.length < 1) return <p>your shoping cart is empty</p>;

  return (
    <Table>
      <TableCaption>
        <p>
          total price of all items:{" "}
          <strong>{totalPriceOfAllItems.toFixed(2)}$</strong>
        </p>
      </TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>
            <strong className="ml-7">Quantity</strong>
          </TableHead>
          <TableHead>Total Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.product.id}>
            <TableCell className="font-medium">{item.product.name}</TableCell>
            <TableCell>{item.product.price} $</TableCell>
            <TableCell>
              <CartButton product={item.product} />
            </TableCell>
            <TableCell>
              {(item.product.price * item.quantity).toFixed(2)} $
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ShopingCartTable;
