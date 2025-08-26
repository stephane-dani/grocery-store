"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaStore } from "react-icons/fa6";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";

const NavBar = () => {
  const { getItemCount } = useCart();
  const pathname = usePathname();
  const defaultClasses = "text-gray-700  hover:text-gray-950 ";

  return (
    <nav className="flex items-center justify-between border-b">
      <div className="flex items-center gap-10  border-gray-200 px-5 py-3">
        <Link href="/">
          <FaStore />
        </Link>
        <ul className="flex gap-7">
          <li>
            <Link href="/home">
              <span
                className={
                  defaultClasses +
                  (pathname === "/home" ? "text-black font-medium" : "")
                }
              >
                Home
              </span>
            </Link>
          </li>
          <li>
            <Link href="/products">
              <span
                className={
                  defaultClasses +
                  (pathname === "/products" ? "text-black font-medium" : "")
                }
              >
                Products
              </span>
            </Link>
          </li>
          <li>
            <Link href="/admin">
              <span
                className={
                  defaultClasses +
                  (pathname === "/admin" ? "text-black font-medium" : "")
                }
              >
                Admin
              </span>
            </Link>
          </li>
        </ul>
      </div>
      <div className="mr-4 flex gap-1">
        <Link href="/shoping-cart">
          <ShoppingCart height="20" />
        </Link>
        <p className="bg-sky-50 px-2 rounded text-xs">{getItemCount()}</p>
      </div>
    </nav>
  );
};

export default NavBar;
