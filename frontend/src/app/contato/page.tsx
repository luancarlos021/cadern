import { getGlobalSettings } from "@/services/global";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Phone, Mail, MapPin } from "lucide-react";

export default async function ContactPage() {
  const globalData = await getGlobalSettings();
  const global = globalData?.[0];

  return (
    <main className="min-h-screen pt-24 pb-12 bg-zinc-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contato" }]} />
        <h1 className="text-4xl font-bold mb-12 text-primary">Entre em contato</h1>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Informações */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
            <h2 className="text-2xl font-bold mb-6 text-primary">Informações</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-accent shrink-0" size={24} />
                <p className="text-zinc-600">{global?.address || "Endereço não cadastrado"}</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-accent shrink-0" size={24} />
                <a href={`tel:${global?.whatsapp}`} className="text-zinc-600 hover:text-primary transition">{global?.whatsapp || "Não disponível"}</a>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-accent shrink-0" size={24} />
                <a href={`mailto:${global?.email}`} className="text-zinc-600 hover:text-primary transition">{global?.email || "Não disponível"}</a>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <form className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 space-y-4" action="#" method="POST">
            <h2 className="text-2xl font-bold mb-6 text-primary">Envie sua mensagem</h2>
            <input type="text" placeholder="Nome" className="w-full p-3 border rounded-lg" required />
            <input type="email" placeholder="E-mail" className="w-full p-3 border rounded-lg" required />
            <textarea placeholder="Mensagem" rows={4} className="w-full p-3 border rounded-lg" required />
            <button type="submit" className="w-full bg-accent text-white py-3 rounded-lg font-bold hover:bg-accent/90 transition">
              Enviar mensagem
            </button>
          </form>
        </div>

        {/* Mapa */}
        <div className="mt-12 bg-white p-4 rounded-2xl shadow-sm border border-zinc-100 h-96 overflow-hidden">
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3969.7522266544884!2d-35.23231792420815!3d-5.748766556787539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7b3abab0d5f1405%3A0x958bd222aae8df65!2sCADERN%20-%20Catedral%20das%20Assembleias%20de%20Deus%20Minist%C3%A9rio%20de%20Marureira%20no%20Rio%20Grande%20do%20Norte!5e0!3m2!1spt-BR!2sbr!4v1780946909609!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl"
             ></iframe>
        </div>
      </div>
    </main>
  );
}
