"use client";
import { useState } from "react";
import { MinistryCard } from "@/components/MinistryCard";

export function MinistriesList({ ministries }: { ministries: any[] }) {
  const [search, setSearch] = useState("");
  const filtered = ministries.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <input
        type="text"
        placeholder="Buscar ministério pelo nome..."
        className="border border-zinc-200 p-3 rounded-lg mb-8 w-full max-w-md shadow-sm"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((ministry: any) => (
            <MinistryCard key={ministry.documentId} ministry={ministry} />
          ))}
        </div>
      ) : (
        <p className="text-zinc-500">Nenhum ministério encontrado.</p>
      )}
    </>
  );
}
