import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Check, ClipboardPaste, Copy, ExternalLink, Instagram, ShieldCheck, X } from 'lucide-react';
import { BRAND, buildInstagramDmUrl } from '../data/site';
import type { Product } from '../data/products';

interface PurchaseModalState {
  product: Product | null;
  copied: boolean;
  clipboardFailed: boolean;
}

interface PurchaseContextValue {
  initiatePurchase: (product: Product) => Promise<void>;
}

const PurchaseModalContext = createContext<PurchaseContextValue | undefined>(undefined);

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export function PurchaseModalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PurchaseModalState>({
    product: null,
    copied: false,
    clipboardFailed: false,
  });

  const closeModal = useCallback(() => {
    setState({ product: null, copied: false, clipboardFailed: false });
  }, []);

  useEffect(() => {
    if (!state.product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.product, closeModal]);

  const initiatePurchase = useCallback(async (product: Product) => {
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(product.purchaseMessage);
        copied = true;
      } else {
        copied = fallbackCopy(product.purchaseMessage);
      }
    } catch {
      copied = fallbackCopy(product.purchaseMessage);
    }

    setState({
      product,
      copied,
      clipboardFailed: !copied,
    });
  }, []);

  const handleManualCopy = async () => {
    if (!state.product) return;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(state.product.purchaseMessage);
        ok = true;
      } else {
        ok = fallbackCopy(state.product.purchaseMessage);
      }
    } catch {
      ok = fallbackCopy(state.product.purchaseMessage);
    }
    setState((prev) => ({ ...prev, copied: ok, clipboardFailed: !ok }));
  };

  return (
    <PurchaseModalContext.Provider value={{ initiatePurchase }}>
      {children}

      {state.product && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 px-3 pb-24 pt-4 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="purchase-modal-title"
          onClick={closeModal}
        >
          <div
            className="glass-panel relative w-full max-w-lg rounded-2xl border border-slate-700/80 bg-[#0B1020] p-4 shadow-2xl shadow-blue-950/60 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6] sm:right-4 sm:top-4"
              aria-label="Close purchase dialog"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-3 flex items-center gap-3 pr-8 sm:mb-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/25 to-[#8B5CF6]/25 text-[#22D3EE] ring-1 ring-blue-400/30 sm:h-11 sm:w-11">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE] sm:text-xs">
                  {state.product.offerBadge} •{' '}
                  <span className="line-through opacity-75">₹{state.product.originalPrice}</span>{' '}
                  ₹{state.product.price} ({state.product.discountLabel})
                </p>
                <h3 id="purchase-modal-title" className="text-base font-bold text-white sm:text-lg">
                  {state.product.cardTitle}
                </h3>
              </div>
            </div>

            {state.copied ? (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200 sm:mb-4 sm:px-4 sm:py-3 sm:text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-semibold text-emerald-100">
                    Message automatically copied!
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-200/90">
                    Tap <strong>Open Instagram DM</strong> below, then <strong>Paste</strong> &amp;{' '}
                    <strong>Send</strong>.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mb-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200 sm:mb-4 sm:px-4 sm:py-3 sm:text-sm">
                Tap <strong>Copy Message</strong> below, then open Instagram DM,{' '}
                <strong>Paste</strong> it in the chat, and hit <strong>Send</strong>.
              </div>
            )}

            {/* Primary CTA placed prominently so it's never hidden behind floating badges */}
            <div className="mb-3 flex flex-col gap-2 sm:mb-4 sm:flex-row sm:gap-2.5">
              <a
                href={buildInstagramDmUrl(state.product.purchaseMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#22D3EE]"
              >
                <Instagram className="h-4 w-4 shrink-0" />
                <span>Open Instagram DM &amp; Paste</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
              </a>
              <a
                href={BRAND.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white sm:py-3 sm:text-sm"
              >
                <span>Profile Fallback</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>

            {/* Clear 3-step visual guide for buyers */}
            <div className="mb-3 grid grid-cols-3 gap-1.5 text-center text-[11px] font-medium text-slate-300 sm:mb-4 sm:gap-2">
              <div className="rounded-lg border border-slate-800 bg-[#07090D] px-1.5 py-2">
                <span className="block text-[10px] font-bold text-[#22D3EE]">STEP 1</span>
                Copied
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#07090D] px-1.5 py-2">
                <span className="block text-[10px] font-bold text-[#3B82F6]">STEP 2</span>
                Open DM
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#07090D] px-1.5 py-2">
                <span className="block text-[10px] font-bold text-[#8B5CF6]">STEP 3</span>
                Paste &amp; Send
              </div>
            </div>

            <div className="mb-3 rounded-xl border border-slate-700/80 bg-[#07090D] p-3 sm:mb-4 sm:p-4">
              <div className="mb-1.5 flex items-center justify-between sm:mb-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-400 sm:text-xs">
                  <ClipboardPaste className="h-3.5 w-3.5 text-[#22D3EE]" />
                  Message to Paste
                </span>
                <button
                  type="button"
                  onClick={handleManualCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-100 transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                >
                  {state.copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Message
                    </>
                  )}
                </button>
              </div>
              <p className="select-all text-xs leading-relaxed text-slate-100 sm:text-sm">
                {state.product.purchaseMessage}
              </p>
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-slate-900/70 px-3 py-2 text-[11px] text-slate-400 sm:px-3.5 sm:py-2.5 sm:text-xs">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
              <span>{BRAND.purchaseNote}</span>
            </div>
          </div>
        </div>
      )}
    </PurchaseModalContext.Provider>
  );
}

export function usePurchaseModal() {
  const ctx = useContext(PurchaseModalContext);
  if (!ctx) {
    throw new Error('usePurchaseModal must be used inside PurchaseModalProvider');
  }
  return ctx;
}
