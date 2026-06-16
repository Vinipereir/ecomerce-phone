import { MapPin, MessageCircle, Instagram, Music2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { FormField } from '../components/FormField';
import { SectionHeading } from '../components/SectionHeading';
import { socialLinks } from '../data/mockData';
import type { ContactSubmission } from '../types';

export function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactSubmission>();

  const onSubmit = handleSubmit(() => {
    reset();
  });

  return (
    <div className="section-shell space-y-10 py-10">
      <SectionHeading eyebrow="Contato & Redes" title="Fale com a NT CELL" description="Cards modernos, formulário de suporte e mapa para orientar a visita." />

      <div className="grid gap-4 md:grid-cols-3">
        <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="neon-card rounded-[24px] p-6 transition hover:-translate-y-1">
          <Instagram className="h-7 w-7 text-neon" />
          <p className="mt-4 text-xl font-semibold">Instagram</p>
          <p className="mt-2 text-sm text-white/60">@ntcell</p>
          <span className="mt-5 inline-flex min-h-12 rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon touch-safe">Seguir</span>
        </a>
        <a href={socialLinks.tiktok} target="_blank" rel="noreferrer" className="neon-card rounded-[24px] p-6 transition hover:-translate-y-1">
          <Music2 className="h-7 w-7 text-neon" />
          <p className="mt-4 text-xl font-semibold">TikTok</p>
          <p className="mt-2 text-sm text-white/60">@ntcell</p>
          <span className="mt-5 inline-flex min-h-12 rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon touch-safe">Seguir</span>
        </a>
        <a href={`${socialLinks.whatsapp}?text=${encodeURIComponent('Olá, quero falar com a NT CELL.')}`} target="_blank" rel="noreferrer" className="neon-card rounded-[24px] p-6 transition hover:-translate-y-1">
          <MessageCircle className="h-7 w-7 text-neon" />
          <p className="mt-4 text-xl font-semibold">WhatsApp</p>
          <p className="mt-2 text-sm text-white/60">Chamar direto no atendimento</p>
          <span className="mt-5 inline-flex min-h-12 rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon touch-safe">Chamar no WhatsApp</span>
        </a>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr,1fr]">
        <form onSubmit={onSubmit} className="neon-card space-y-5 rounded-[30px] p-6">
          <SectionHeading eyebrow="Formulário" title="Conte seu problema" />
          <FormField label="Nome" registration={register('name', { required: 'Informe seu nome.' })} error={errors.name} />
          <FormField label="Telefone" registration={register('phone', { required: 'Informe seu telefone.' })} error={errors.phone} />
          <FormField label="Modelo do celular" registration={register('model', { required: 'Informe o modelo.' })} error={errors.model} />
          <label className="block space-y-2">
            <span className="text-sm text-white/75">Descrição do problema</span>
            <textarea
              {...register('problem', { required: 'Descreva o problema.' })}
              rows={5}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none"
            />
            {errors.problem ? <p className="text-sm text-red-300">{errors.problem.message}</p> : null}
          </label>
          <button className="min-h-12 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black touch-safe">Enviar contato</button>
        </form>

        <div className="space-y-6">
          <div className="neon-card rounded-[30px] p-6">
            <div className="flex items-center gap-3 text-neon">
              <MapPin className="h-5 w-5" />
              <span className="font-semibold">Horário e localização</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Atendimento de segunda a sábado, das 9h às 19h. Consulte nossa localização pelo mapa abaixo.
            </p>
          </div>
          <div className="overflow-hidden rounded-[30px] border border-white/10">
            <iframe
              title="Mapa NT CELL"
              src="https://www.google.com/maps?q=São%20Paulo&output=embed"
              className="h-[360px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
