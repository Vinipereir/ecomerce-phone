import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';

export function FormField({
  label,
  error,
  registration,
  type = 'text',
  placeholder,
}: {
  label: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-white/75">{label}</span>
      <input
        {...registration}
        type={type}
        placeholder={placeholder}
        className={`w-full rounded-2xl border bg-white/[0.03] px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-gold/40 focus:ring-1 focus:ring-gold/30 ${
          error ? 'border-red-400/60' : 'border-white/10'
        }`}
      />
      {error ? <p className="text-sm text-red-300">{error.message}</p> : null}
    </label>
  );
}
