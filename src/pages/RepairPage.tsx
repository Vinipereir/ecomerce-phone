import { MessageCircle } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { serviceSteps, serviceTable, socialLinks } from '../data/mockData';

export function RepairPage() {
  return (
    <div className="section-shell space-y-10 py-10">
      <SectionHeading
        eyebrow="Assistência técnica"
        title="Traga seu celular"
        description="Fluxo simples, orçamento claro e atendimento pensado para conversão rápida."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {serviceSteps.map((step, index) => (
          <div key={step} className="neon-card rounded-[24px] p-5 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-neon to-neonHover text-black font-bold">
              {index + 1}
            </div>
            <p className="text-sm text-white/80">{step}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-[30px] border border-cyan-400/20 bg-[#111111]">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-white/55">
            <tr>
              <th className="px-5 py-4 font-medium">Serviço</th>
              <th className="px-5 py-4 font-medium">Preço estimado</th>
              <th className="px-5 py-4 font-medium">Prazo</th>
            </tr>
          </thead>
          <tbody>
            {serviceTable.map((row) => (
              <tr key={row.service} className="border-t border-white/10">
                <td className="px-5 py-4 text-white">{row.service}</td>
                <td className="px-5 py-4 text-white/75">{row.price}</td>
                <td className="px-5 py-4 text-white/75">{row.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <a
        href={`${socialLinks.whatsapp}?text=${encodeURIComponent('Olá, preciso de orçamento para assistência técnica.')}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-neon to-neonHover px-6 py-3 font-semibold text-black touch-safe"
      >
        <MessageCircle className="h-4 w-4" /> Solicitar orçamento no WhatsApp
      </a>
    </div>
  );
}
