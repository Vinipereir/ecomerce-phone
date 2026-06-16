import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { FormField } from '../components/FormField';
import { SectionHeading } from '../components/SectionHeading';
import { useAuth } from '../context/AuthContext';

type AuthForm = {
  name: string;
  email: string;
  password: string;
};

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { login, register: registerUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AuthForm>({
    defaultValues: { name: '', email: '', password: '' },
  });

  const fallback = (location.state as { from?: string } | null)?.from ?? '/';

  const handleTestAccess = async () => {
    setServerError('');

    try {
      await login('cliente@amgstore.com', 'Cliente@123');
      navigate(fallback, { replace: true });
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Não foi possível liberar o acesso de teste.');
    }
  };

  const onSubmit = handleSubmit(async (data) => {
    setServerError('');
    try {
      if (mode === 'login') {
        await login(data.email, data.password);
      } else {
        await registerUser(data);
      }

      navigate(fallback, { replace: true });
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Não foi possível concluir a autenticação.');
    }
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070A12]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,212,255,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(0,255,204,0.12),_transparent_30%)]" />
      <div className="absolute left-10 top-10 h-56 w-56 rounded-full bg-neon/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-neon2/10 blur-3xl" />

      <div className="section-shell relative grid min-h-screen items-center py-8 lg:grid-cols-[1.02fr,0.98fr] lg:gap-10">
        <motion.div initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="space-y-8 pb-8 lg:pr-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-neon/25 bg-neon/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-neon">
            <Sparkles className="h-3.5 w-3.5" /> NT CELL Access
          </div>

          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.45em] text-white/45">Entrar para acessar a loja</p>
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Bem-vindo ao acesso <span className="text-neon">premium</span> da NT CELL.
            </h1>
            <p className="max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              Faça login ou crie sua conta para navegar pela loja, salvar seu carrinho e finalizar pedidos.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: 'Sessão segura' },
              { icon: BadgeCheck, label: 'Compra liberada' },
              { icon: Sparkles, label: 'Visual neon' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="neon-card rounded-[24px] px-4 py-4 text-sm text-white/75">
                  <Icon className="mb-3 h-5 w-5 text-neon" />
                  {item.label}
                </div>
              );
            })}
          </div>

          {mode === 'login' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[24px] border border-cyan-400/20 bg-black/35 p-4 text-sm text-white/75">
                Demo admin: <span className="text-neon">admin@amgstore.com</span>
              </div>
              <div className="rounded-[24px] border border-cyan-400/20 bg-black/35 p-4 text-sm text-white/75">
                Demo cliente: <span className="text-neon">cliente@amgstore.com</span>
              </div>
            </div>
          ) : null}
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 22, scale: 0.98 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.35 }} className="relative">
          <div className="absolute -inset-4 rounded-[40px] bg-neon/10 blur-2xl" />
          <form onSubmit={onSubmit} className="relative overflow-hidden rounded-[36px] border border-cyan-400/20 bg-[#0e111a]/90 p-6 shadow-[0_0_50px_rgba(0,212,255,0.12)] backdrop-blur-xl md:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-neon via-neon2 to-neonHover" />

            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.35em] text-neon">{mode === 'login' ? 'Login' : 'Cadastro'}</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">{mode === 'login' ? 'Entrar na conta' : 'Criar conta'}</h2>
              <p className="mt-3 text-sm leading-7 text-white/60">{mode === 'login' ? 'Use sua conta para acessar a loja e continuar sua compra.' : 'Crie sua conta para liberar acesso completo à loja.'}</p>
            </div>

            <div className="space-y-5">
              {mode === 'register' ? (
                <FormField label="Nome" registration={register('name', { required: 'Informe seu nome.' })} error={errors.name} placeholder="Seu nome completo" />
              ) : null}
              <FormField
                label="E-mail"
                type="email"
                registration={register('email', {
                  required: 'Informe um e-mail válido.',
                  pattern: { value: /\S+@\S+\.\S+/, message: 'Digite um e-mail válido.' },
                })}
                error={errors.email}
                placeholder="voce@exemplo.com"
              />
              <FormField
                label="Senha"
                type="password"
                registration={register('password', {
                  required: 'Informe uma senha.',
                  minLength: { value: 6, message: 'Use ao menos 6 caracteres.' },
                })}
                error={errors.password}
                placeholder="Sua senha"
              />
            </div>

            {serverError ? <p className="mt-5 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">{serverError}</p> : null}

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black transition hover:scale-[1.01] disabled:opacity-60 touch-safe"
            >
              {mode === 'login' ? 'Entrar' : 'Criar conta'}
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <div className="mt-5 flex items-center justify-between gap-4 text-sm text-white/60">
              <button type="button" className="text-neon hover:text-white">Esqueci minha senha</button>
              <button type="button" onClick={() => navigate(mode === 'login' ? '/cadastro' : '/login', { replace: true, state: { from: fallback } })} className="text-neon hover:text-white">
                {mode === 'login' ? 'Criar conta' : 'Já tenho conta'}
              </button>
            </div>

            {mode === 'login' ? (
              <button
                type="button"
                onClick={handleTestAccess}
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-neon/35 bg-neon/10 px-5 py-3 font-semibold text-neon transition hover:border-neon/60 hover:bg-neon/15 touch-safe"
              >
                Acessar site em modo teste
              </button>
            ) : null}
          </form>
        </motion.div>
      </div>
    </div>
  );
}
