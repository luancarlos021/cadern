export function DonationSection({ pixKey, pixQrCode }: { pixKey: string, pixQrCode: any }) {
  return (
    <section className="bg-zinc-50 py-12 rounded-xl text-center">
      <h2 className="text-2xl font-semibold mb-4">Contribua com a Igreja</h2>
      <p className="mb-4">Use nossa chave PIX para ofertar: <strong>{pixKey}</strong></p>
      {/* O QrCode viria aqui, vamos deixar como placeholder por enquanto */}
      <div className="text-xs text-zinc-400 italic">QR Code PIX disponível no painel</div>
    </section>
  );
}
