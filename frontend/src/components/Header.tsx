"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { List, X } from "@phosphor-icons/react/dist/ssr";

interface HeaderProps { churchName: string; }

export function Header({ churchName }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <Image src="/logo-cadern.png" alt={churchName} width={180} height={60} className="h-12 w-auto" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 justify-center grow">
          <Link href="/sobre" className="text-sm font-bold text-primary hover:text-accent">A CADERN</Link>
          <Link href="/ministerios" className="text-sm font-bold text-primary hover:text-accent">MINISTÉRIOS</Link>
          <Link href="/noticias" className="text-sm font-bold text-primary hover:text-accent">NOTÍCIAS</Link>
          <Link href="/contato" className="text-sm font-bold text-primary hover:text-accent">CONTATO</Link>
          <Link href="/doar" className="text-sm font-bold text-accent hover:text-accent/80">CONTRIBUA</Link>
        </div>

        {/* Hamburger Button */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <List size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b p-4 flex flex-col gap-4">
          <Link href="/sobre" onClick={() => setIsOpen(false)}>A CADERN</Link>
          <Link href="/ministerios" onClick={() => setIsOpen(false)}>MINISTÉRIOS</Link>
          <Link href="/noticias" onClick={() => setIsOpen(false)}>NOTÍCIAS</Link>
          <Link href="/contato" onClick={() => setIsOpen(false)}>CONTATO</Link>
          <Link href="/doar" onClick={() => setIsOpen(false)} className="text-accent font-bold">CONTRIBUA</Link>
        </div>
      )}
    </header>
  );
}
