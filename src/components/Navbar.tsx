"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import SearchBar from "./SearchBar";
import { Bell, Home, Menu, X } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);

  return (
    <nav className="w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* LEFT: Logo + Name */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Langarte.Tees"
                width={36}
                height={36}
                className="w-6 h-6 md:w-9 md:h-9"
              />
              {/* Name visible on all devices */}
              <p className="text-md font-medium tracking-wider text-gray-800">
                LANGARTE.TEES
              </p>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex gap-6 ml-6 text-gray-700 font-medium">
              <Link href="/sobre" className="hover:text-gray-900 transition">
                Sobre
              </Link>
              <Link href="/encomendar" className="hover:text-gray-900 transition">
                Encomendar
              </Link>
              <Link href="/personalizar" className="hover:text-gray-900 transition">
                Personalizar
              </Link>
              <Link href="/contact" className="hover:text-gray-900 transition">
                Contacto
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            {/* Search only on desktop */}
            <SearchBar className="hidden md:block" />
            <Link href="/" className="hidden md:block">
              <Home className="w-5 h-5 text-gray-600"/>
            </Link>
            <Bell className="hidden md:block w-5 h-5 text-gray-600"/>
            <ShoppingCartIcon/>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
          <div className="flex flex-col gap-4 px-4 py-4 text-gray-700 font-medium">
            <Link href="/sobre" className="hover:text-gray-900 transition">
              Sobre
            </Link>
            <Link href="/encomendar" className="hover:text-gray-900 transition">
              Encomendar
            </Link>
            <Link href="/personalizar" className="hover:text-gray-900 transition">
              Personalizar
            </Link>
            <Link href="/contact" className="hover:text-gray-900 transition">
              Contacto
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;