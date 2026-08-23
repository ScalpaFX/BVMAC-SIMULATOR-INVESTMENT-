// Helper: formatFcfa(amount, options)
// - amount: number (en unité Fcfa)
// - options.decimals: number (par défaut 0)
// - options.suffix: string (par défaut ' Fcfa')
export function formatFcfa(amount, options = {}) {
  const { decimals = 0, suffix = ' Fcfa' } = options;
  if (amount == null || isNaN(Number(amount))) return '0' + suffix;
  const opts = { maximumFractionDigits: decimals, minimumFractionDigits: decimals };
  return new Intl.NumberFormat('fr-FR', opts).format(Number(amount)) + suffix;
}

// Usage example:
// import { formatFcfa } from './assets/js/currency.js';
// document.querySelectorAll('.amount').forEach(el => {
//   const val = Number(el.dataset.value ?? el.textContent.replace(/[^\d.-]/g, '') || 0);
//   el.textContent = formatFcfa(val);
// });
