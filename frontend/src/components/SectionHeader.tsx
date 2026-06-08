import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

interface SectionHeaderProps {
  title: string;
  linkHref: string;
  linkText: string;
}

export function SectionHeader({ title, linkHref, linkText }: SectionHeaderProps) {
  return (
    <header className="flex items-center justify-between mb-8">
      <h2 className="text-3xl font-bold text-primary whitespace-nowrap">{title}</h2>
      <div className="flex-grow h-px bg-zinc-200 mx-6"></div>
      <Link href={linkHref} className="group text-accent hover:text-accent/80 flex items-center gap-1 whitespace-nowrap transition-colors">
        {linkText} <ArrowRight size={20} weight="light" className="transition-transform group-hover:translate-x-1" />
      </Link>
    </header>
  );
}
