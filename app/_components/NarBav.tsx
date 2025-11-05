'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="w-full bg-slate-800 text-white flex gap-6 px-8 py-3 shadow-md">
      <ul className="flex gap-6">
        {links.map(({ href, label }) => {
          const isActive = pathname === href;
          return (
            <li key={href} className={isActive ? "font-bold" : ""}>
              <Link
                href={href}
                className={`text-lg hover:underline hover:text-blue-400 transition ${isActive ? 'font-bold underline' : "opacity-80"}`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
