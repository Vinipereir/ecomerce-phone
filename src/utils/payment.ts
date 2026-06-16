import type { PaymentMethod } from '../types';

export function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function calculateDiscount(subtotal: number, paymentMethod: PaymentMethod) {
  if (paymentMethod === 'pix') {
    return subtotal * 0.05;
  }

  return 0;
}

export function calculatePaymentTotal(subtotal: number, shipping: number, paymentMethod: PaymentMethod) {
  const discount = calculateDiscount(subtotal, paymentMethod);
  return {
    discount,
    total: subtotal - discount + shipping,
  };
}

export function calculateInstallmentAmount(total: number, installments = 12) {
  return total / installments;
}

export function paymentLabel(method: PaymentMethod) {
  if (method === 'pix') return 'PIX';
  if (method === 'cartao') return 'Cartão de crédito';
  return 'Boleto';
}
