"use client";
import { QRCodeSVG } from "qrcode.react";

export function PixSection({ pixKey }: { pixKey: string }) {
  return (
    <div className="border p-8 rounded-2xl bg-white shadow-sm">
      <h2 className="text-xl font-bold mb-6 text-primary">Doe via PIX</h2>
      <div className="flex justify-center mb-6">
        <QRCodeSVG value={pixKey} size={200} />
      </div>
      <p className="font-mono text-lg bg-zinc-50 p-4 border rounded break-all">{pixKey}</p>
      <p className="text-sm text-zinc-500 mt-4">Copie a chave ou escaneie o QR Code acima para realizar a transferência.</p>
    </div>
  );
}
