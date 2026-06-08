interface Ministry {
  documentId: string;
  name: string;
  description: string;
  leader: string;
  contact: string;
}

export function MinistryCard({ ministry }: { ministry: Ministry }) {
  return (
    <div className="border p-4 rounded-lg shadow-sm">
      <h3 className="text-lg font-bold">{ministry.name}</h3>
      <p className="text-zinc-600 text-sm mb-2">{ministry.description}</p>
      <p className="text-xs font-semibold">Líder: {ministry.leader}</p>
      <p className="text-xs text-primary">Contato: {ministry.contact}</p>
    </div>
  );
}
