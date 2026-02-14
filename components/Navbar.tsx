import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full h-20 bg-black text-white flex items-center justify-between px-10 border-b border-gray-800 shadow-md">

      {/* Logo / Name */}
      <div className="text-2xl font-bold tracking-wide">
        <Link href="/">Adarsh Dabral</Link>
      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-8 text-lg font-medium">
        <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
          <Link href="/">Home</Link>
        </li>
        <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
          <Link href="/about">About</Link>
        </li>
        <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
          <Link href="/projects">Projects</Link>
        </li>
        <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
          <Link href="/contact">Contact</Link>
        </li>
      </ul>

    </nav>
  );
}