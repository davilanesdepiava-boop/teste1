import { DEMO_WHATSAPP_NUMBER } from '../data/acaiData';
import { CartItem } from '../types/acai';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function buildWhatsAppOrderMessage(items: CartItem[], customerName: string, notes: string): string {
  const cleanName = customerName.trim() || 'Cliente (Demonstração)';
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const lines: string[] = [
    'Olá! Gostaria de fazer um pedido na Açaí com Leite Ninhooo!',
    '',
    `Cliente: ${cleanName}`,
    '',
    'Pedido:',
  ];

  items.forEach((item, index) => {
    const subtotal = item.unitPrice * item.quantity;
    if (item.kind === 'custom' && item.details) {
      const ingText =
        item.details.ingredients.length > 0
          ? item.details.ingredients.join(', ')
          : 'Nenhum selecionado';
      const topText =
        item.details.toppings.length > 0
          ? item.details.toppings.join(', ')
          : 'Sem cobertura';

      lines.push(
        `${index + 1}. ${item.quantity}x Açaí personalizado de ${item.details.sizeLabel} (${formatBRL(subtotal)})`
      );
      lines.push(`   Base: ${item.details.baseLabel}`);
      lines.push(`   Acompanhamentos: ${ingText}`);
      lines.push(`   Cobertura: ${topText}`);
    } else {
      lines.push(
        `${index + 1}. ${item.quantity}x ${item.title} — ${item.subtitle} (${formatBRL(subtotal)})`
      );
    }
  });

  if (notes.trim()) {
    lines.push('');
    lines.push(`Observações: ${notes.trim()}`);
  }

  lines.push('');
  lines.push(`Total demonstrativo: ${formatBRL(total)}.`);
  lines.push('');
  lines.push('Obrigado!');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
