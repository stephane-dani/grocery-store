import Link from "next/link";
import { FaStore } from "react-icons/fa6";

const NavBar = () => {
  return (
    <nav className="flex items-center gap-10 border-b border-gray-200 px-5 py-3">
      <Link href="/">
        <FaStore />
      </Link>
      <ul className="flex gap-7">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/products">Products</Link>
        </li>
        <li>
          <Link href="/admin">Admin</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
