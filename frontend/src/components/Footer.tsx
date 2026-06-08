"use client";

import { FacebookLogo, InstagramLogo, YoutubeLogo, MapPin, Phone } from "@phosphor-icons/react";
import Link from "next/link";

export function Footer({ global }: { global: any }) {
  if (!global) return null;

  return (
    <footer className="bg-primary text-white py-16">
      <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <p className="font-bold text-lg mb-4">{global.churchName}</p>
          <div className="flex gap-4">
            {global.facebook && <a href={global.facebook} target="_blank" rel="noopener noreferrer"><FacebookLogo size={24} className="hover:text-accent cursor-pointer" /></a>}
            {global.instagram && <a href={global.instagram} target="_blank" rel="noopener noreferrer"><InstagramLogo size={24} className="hover:text-accent cursor-pointer" /></a>}
            {global.youtube && <a href={global.youtube} target="_blank" rel="noopener noreferrer"><YoutubeLogo size={24} className="hover:text-accent cursor-pointer" /></a>}
          </div>
        </div>

        <div><h4 className="font-bold mb-4">Institucional</h4><ul className="text-sm space-y-2 opacity-80"><li><Link href="/sobre">A CADERN</Link></li><li><Link href="/noticias">Notícias</Link></li></ul></div>
        <div><h4 className="font-bold mb-4">Eventos</h4><ul className="text-sm space-y-2 opacity-80"><li><Link href="/eventos">Próximos Eventos</Link></li><li><Link href="/eventos">Calendário</Link></li></ul></div>

        <div>
          <h4 className="font-bold mb-4">Contato</h4>
          <p className="text-sm flex items-center gap-2 opacity-80"><MapPin size={16}/> {global.address}</p>
          <p className="text-sm flex items-center gap-2 opacity-80"><Phone size={16}/> {global.whatsapp}</p>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/20 text-center text-xs opacity-60">
        &copy; {new Date().getFullYear()} {global.churchName}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
