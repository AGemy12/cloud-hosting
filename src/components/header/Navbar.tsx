import Link from "next/link";
import { GrTechnology } from "react-icons/gr";

export default function Navbar() {
  return (
    <nav className="flex items-center gap-8">
      <Link
        href="/"
        className="flex items-center justify-center font-bold text-2xl text-pink-700"
      >
        CLOUD
        <GrTechnology />
        HOSTING
      </Link>
      <ul className="flex items-center gap-4">
        <Link href="/" className="font-bold duration-300 hover:text-pink-500">
          Home
        </Link>
        <Link
          href="/about"
          className="font-bold duration-300 hover:text-pink-500"
        >
          About
        </Link>
        <Link
          href="/articles"
          className="font-bold duration-300 hover:text-pink-500"
        >
          Articles
        </Link>
        <Link
          href="/admin"
          className="font-bold duration-300 hover:text-pink-500"
        >
          Admin Dashbaord
        </Link>
      </ul>
    </nav>
  );
}
