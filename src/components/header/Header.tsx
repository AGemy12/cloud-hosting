import Link from "next/link";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="bg-gray-300">
      <div className="flex justify-between items-center py-4 max-w-350 mx-auto w-full">
        {" "}
        <Navbar />
        <div className="flex items-center gap-4">
          <Link
            href="login"
            className="text-sm font-bold text-white/80 bg-blue-700 duration-300 hover:text-white px-4 py-2 rounded-lg "
          >
            Login
          </Link>
          <Link
            href="register"
            className="duration-300 text-sm font-bold text-black/80 hover:text-white bg-white  hover:bg-blue-700 border border-blue-700 rounded-lg px-4 py-2"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
