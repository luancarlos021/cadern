import { getGlobalSettings } from "@/services/global";
import { Breadcrumb } from "@/components/Breadcrumb";
import { BlocksRenderer } from "@/components/BlocksRenderer";

export default async function AboutPage() {
  const globalData = await getGlobalSettings();
  const global = globalData?.[0];

  return (
    <main className="min-h-screen pt-24 pb-12 bg-zinc-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Sobre" }]} />

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm">
          <h1 className="text-4xl font-bold text-primary mb-8">Sobre a CADERN</h1>
          <div className="prose prose-zinc max-w-none text-lg leading-relaxed text-zinc-700">
            {global?.about ? (
              <BlocksRenderer content={global.about} />
            ) : (
              <p>Conteúdo sobre a igreja em breve.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
