"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { categories } from "@/lib/posts-base";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    document.documentElement.classList.toggle("light", !dark);
    try { sessionStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* Storage can be unavailable. */ }
  };

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 h-[76px] lg:h-24 shrink-0 flex items-center bg-theme-bg border-b border-theme-border/20">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6 flex items-center justify-between transition-all duration-300">
        {/* Site Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center space-x-2 sm:space-x-3 font-serif-editorial text-[22px] sm:text-3xl lg:text-4xl tracking-tight text-theme-fg hover:underline underline-offset-4 decoration-1"
        >
          <div className="flex items-center justify-center w-8 h-8 md:w-9 md:h-9 border border-theme-border font-serif text-xl md:text-2xl font-normal select-none text-theme-fg bg-transparent leading-none">
            ?
          </div>
          <span>DIDYOUKNOW</span>
        </Link>

        {/* Navigation & Actions */}
        <div className="flex items-center gap-1 md:gap-6">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-5">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                aria-current={pathname === "/category/" + category.slug ? "page" : undefined}
                className="text-xs font-sans uppercase font-bold tracking-widest text-theme-fg transition-all link-hover py-1"
              >
                {category.name}
              </Link>
            ))}
          </nav>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="text-[10px] uppercase font-bold tracking-widest text-theme-fg border border-theme-border px-3 min-h-11 lg:min-h-8 hover:bg-theme-accent-bg hover:text-theme-accent-fg transition-all duration-200 cursor-pointer"
          >
            <span className="light-label">● Dark</span><span className="dark-label">○ Light</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="lg:hidden p-2 text-theme-fg hover:bg-theme-border/10 transition-colors"
          >
            {isOpen ? (
              /* Close Icon (X) */
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              /* Hamburger Icon */
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      {isOpen && (
        <nav className="absolute top-full left-0 lg:hidden border-t border-theme-border bg-theme-bg w-full py-4 flex flex-col space-y-3 px-4 transition-colors duration-300">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
                aria-current={pathname === "/category/" + category.slug ? "page" : undefined}
              onClick={closeMenu}
              className="text-xs font-sans uppercase font-bold tracking-widest text-theme-fg py-2.5 link-hover w-max"
            >
              {category.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
