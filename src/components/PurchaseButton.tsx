import { Instagram } from 'lucide-react';
import type { Product } from '../data/products';
import { usePurchaseModal } from '../context/PurchaseModalContext';

interface PurchaseButtonProps {
  product: Product;
  label?: string;
  variant?: 'accent' | 'primary';
  className?: string;
  hideIcon?: boolean;
}

export function PurchaseButton({
  product,
  label,
  variant = 'accent',
  className = '',
  hideIcon = false,
}: PurchaseButtonProps) {
  const { initiatePurchase } = usePurchaseModal();
  const isDisabled = product.availability === 'unavailable';
  const buttonText =
    label ??
    (product.availability === 'coming_soon' ? 'Notify / Buy on Instagram' : `Buy for ₹${product.price}`);

  const styleClass =
    variant === 'accent'
      ? product.accentColor.buttonGradientClass
      : 'bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white hover:brightness-110 shadow-lg shadow-blue-600/25';

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={() => initiatePurchase(product)}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#22D3EE] focus:ring-offset-2 focus:ring-offset-[#07090D] disabled:cursor-not-allowed disabled:opacity-50 ${styleClass} ${className}`}
      data-product-slug={product.slug}
    >
      {!hideIcon && <Instagram className="h-4 w-4 shrink-0" />}
      <span>{buttonText}</span>
    </button>
  );
}
