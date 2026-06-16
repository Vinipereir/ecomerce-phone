export function Stars({ value }: { value: number }) {
  const rounded = Math.round(value);
  return <span className="text-sm text-gold">{'★'.repeat(rounded)}{'☆'.repeat(Math.max(0, 5 - rounded))}</span>;
}
