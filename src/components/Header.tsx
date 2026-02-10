"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BinaryEgg from "@/components/BinaryEgg";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <h1 className="site-title">
        <Link href="/"><BinaryEgg>Rui Xu</BinaryEgg></Link>
      </h1>
      <nav className="site-nav">
        <Link href="/" className={pathname === "/" ? "active" : ""}>
          About
        </Link>
        <Link
          href="/posts"
          className={pathname.startsWith("/posts") ? "active" : ""}
        >
          Posts
        </Link>
      </nav>
    </header>
  );
}
