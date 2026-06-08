import Link from "next/link";

export function DonateCall() {
  return (
    <section className="container mx-auto px-4 py-16 text-center bg-primary text-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold mb-4">Contribua com a Obra</h2>
      <p className="mb-8 opacity-90 text-lg">Sua oferta ajuda a expandir o Reino de Deus.</p>
      <Link href="/doar" className="bg-accent text-white px-8 py-3 rounded-full font-bold hover:bg-accent/90 transition shadow-md">
        Fazer uma doação
      </Link>
    </section>
  );
}
