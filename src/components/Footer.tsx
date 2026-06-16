import { Instagram, MessageCircle, Smartphone, Ticket } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { socialLinks, whatsappNumber } from '../data/mockData';

export function Footer() {
  return (
    <footer className="border-t border-cyan-400/20 bg-black/80">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.4fr,1fr,1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-neon/30 bg-neon/10 text-neon neon-ring">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <p className="neon-title text-sm font-semibold">NT CELL</p>
              <p className="text-xs uppercase tracking-[0.35em] text-white/40">Loja premium mobile</p>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/65">
            iPhones, Androids selecionados, acessórios essenciais e assistência técnica com visual moderno e foco em conversão.
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">Links</p>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <NavLink to="/loja">Loja</NavLink>
            <NavLink to="/assistencia">Assistência Técnica</NavLink>
            <NavLink to="/contato">Contato</NavLink>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">Redes</p>
          <div className="flex flex-col gap-3">
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-white/70 transition hover:text-neon">
              <Instagram className="h-4 w-4 text-neon" /> Instagram @ntcell
            </a>
            <a href={socialLinks.tiktok} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-white/70 transition hover:text-neonHover">
              <Ticket className="h-4 w-4 text-neon" /> TikTok @ntcell
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-white/70 transition hover:text-neonHover"
            >
              <MessageCircle className="h-4 w-4 text-neon" /> WhatsApp +55 (11) 99999-9999
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
