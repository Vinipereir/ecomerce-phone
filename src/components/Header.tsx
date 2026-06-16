import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, Smartphone, UserCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/loja', label: 'Loja' },
  { to: '/assistencia', label: 'Assistência' },
  { to: '/contato', label: 'Contato' },
  { to: '/admin', label: 'Admin' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-400/15 bg-black/75 backdrop-blur-2xl">
      <div className="section-shell flex items-center justify-between py-4">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-neon/35 bg-neon/10 text-neon neon-ring">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <p className="neon-title text-xs uppercase tracking-[0.4em] text-white/50">NT CELL</p>
            <p className="text-sm font-semibold text-white/90">iPhones, acessórios e assistência técnica</p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                  `text-sm font-medium transition ${isActive ? 'text-neon' : 'text-white/70 hover:text-white'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <NavLink
            to="/carrinho"
            className="relative rounded-full border border-cyan-400/15 bg-white/5 p-3 transition hover:border-neon/40 hover:bg-neon/10 touch-safe"
          >
            <ShoppingBag className="h-4 w-4" />
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-neon px-1 text-[10px] font-bold text-black">
                {itemCount}
              </span>
            ) : null}
          </NavLink>

          {isAuthenticated ? (
            <div className="hidden items-center gap-3 rounded-full border border-cyan-400/15 bg-white/5 px-4 py-2 md:flex">
              <UserCircle2 className="h-4 w-4 text-neon" />
              <span className="text-sm text-white/80">{user?.name}</span>
              <button className="text-sm text-neon transition hover:text-white" onClick={logout}>
                Sair
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className="hidden rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon transition hover:bg-neon hover:text-black md:inline-flex touch-safe"
            >
              Entrar
            </NavLink>
          )}

          <button
            type="button"
            className="inline-flex rounded-full border border-cyan-400/15 bg-white/5 p-3 md:hidden touch-safe"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4 text-neon" /> : <Menu className="h-4 w-4 text-neon" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-cyan-400/15 bg-black/95 px-4 py-5 md:hidden"
          >
            <div className="section-shell flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className="touch-safe rounded-2xl border border-white/5 px-4 py-3 text-white/80">
                  {item.label}
                </NavLink>
              ))}
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="w-fit rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon touch-safe"
                >
                  Sair da conta
                </button>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="w-fit rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon touch-safe"
                >
                  Entrar
                </NavLink>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
