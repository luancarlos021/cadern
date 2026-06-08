import { getGlobalSettings } from "@/services/global";
import { PixSection } from "@/components/PixSection";
import { Breadcrumb } from "@/components/Breadcrumb";

export default async function DonationPage() {
  const globalData = await getGlobalSettings();
  const global = globalData?.[0];

  return (
    <main className="min-h-screen pt-24 pb-12 bg-zinc-50">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Doar" }]} />
        <h1 className="text-4xl font-bold mb-6 text-primary">Contribua com a Obra</h1>
        <p className="text-zinc-600 mb-8 text-lg">
          Sua contribuição ajuda a manter nossas atividades e projetos de expansão do Reino.
        </p>

        {global?.pixKey ? (
          <PixSection pixKey={global.pixKey} />
        ) : (
          <p className="text-zinc-500">Dados de doação indisponíveis no momento.</p>
        )}
      </div>
    </main>
  );
}
