"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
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
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Price by item</TableHead>
          <TableHead>
            <strong className="ml-7">Quantity</strong>
          </TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.product.id}>
            <TableCell className="font-medium">{item.product.name}</TableCell>
            <TableCell>${item.product.price}</TableCell>
            <TableCell>
              <CartButton product={item.product} />
            </TableCell>
            <TableCell className="text-right">
              ${(item.product.price * item.quantity).toFixed(2)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">
            ${totalPriceOfAllItems.toFixed(2)}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

export default ShopingCartTable;
