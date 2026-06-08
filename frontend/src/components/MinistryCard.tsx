import Link from "next/link";

export function MinistryCard({ ministry }: { ministry: any }) {
  return (
    <Link href={`/ministerios/${ministry.documentId}`} className="group block bg-white rounded-lg shadow-sm hover:shadow-md transition border border-zinc-100 overflow-hidden">
      <div className="relative h-48">
         {ministry.image?.url ? (
           <img src={`http://192.168.0.13:1337${ministry.image.url}`} alt={ministry.name} className="w-full h-full object-cover" />
         ) : (
           <div className="w-full h-full bg-primary/10 flex items-center justify-center">Sem imagem</div>
         )}
      </div>
      <div className="p-4">
        <h4 className="font-bold text-lg text-primary mb-1">{ministry.name}</h4>
        <p className="text-sm text-zinc-600 mb-1">Coordenação: {ministry.coordinators}</p>
        <p className="text-sm text-primary font-medium">{ministry.email}</p>
      </div>
    </Link>
  );
}
