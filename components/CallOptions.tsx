"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Phone, MessageSquare, Calendar, Mail, X, ChevronDown } from "lucide-react";

const PHONE = "+19497490001";
const PHONE_DISPLAY = "(949) 749-0001";
const EMAIL = "chad@stackconsultingai.com";
const BOOK_30 = "https://calendar.app.google/ETg6rLgxWWS855y9A";

export type CallOptionsVariant = "primary" | "ghost" | "navy";

export default function CallOptions({
  label = "Schedule a call",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: CallOptionsVariant;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  // Phones get a bottom sheet so the whole menu is always on screen.
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        !sheetRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const triggerClass =
    variant === "primary"
      ? "btn-cta-call"
      : variant === "navy"
        ? "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-white text-navy-900 hover:bg-white/90 font-semibold transition-colors"
        : "btn-ghost";

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`${triggerClass} inline-flex items-center gap-2`}
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && !isPhone && (
        <div
          role="menu"
          className="absolute left-0 sm:min-w-[320px] mt-2 bg-white border border-border rounded-md shadow-lg overflow-hidden z-50"
        >
          <div className="px-4 py-3 bg-soft border-b border-border flex items-start justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-wider text-navy-700/60 font-semibold">
                How would you like to connect?
              </p>
              <p className="text-xs text-navy-700/60 mt-0.5">
                Pick whichever works for you.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="text-navy-700/60 hover:text-navy-900 -mr-1 -mt-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <a
            role="menuitem"
            href={`tel:${PHONE}`}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-soft border-b border-border transition-colors"
          >
            <Phone className="w-5 h-5 text-orange-600 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy-900">Call now</p>
              <p className="text-xs text-navy-700/60">
                {PHONE_DISPLAY} · 8am-6pm PT, Mon-Fri
              </p>
            </div>
          </a>

          <a
            role="menuitem"
            href={`sms:${PHONE}`}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-soft border-b border-border transition-colors"
          >
            <MessageSquare className="w-5 h-5 text-orange-600 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy-900">Text us</p>
              <p className="text-xs text-navy-700/60">Reply within 1 business hour</p>
            </div>
          </a>

          <a
            role="menuitem"
            href={BOOK_30}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-soft border-b border-border transition-colors"
          >
            <Calendar className="w-5 h-5 text-brand shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy-900">Book a 30-min call</p>
              <p className="text-xs text-navy-700/60">
                Live calendar — pick a slot, get a Google Meet invite
              </p>
            </div>
          </a>


          <a
            role="menuitem"
            href={`mailto:${EMAIL}`}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-soft transition-colors"
          >
            <Mail className="w-5 h-5 text-navy-700 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy-900">Just email us</p>
              <p className="text-xs text-navy-700/60 truncate">{EMAIL}</p>
            </div>
          </a>
        </div>
      )}

      {open && isPhone &&
        createPortal(
          <>
            <div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[90] bg-navy-900/40"
            />
            <div
              ref={sheetRef}
              role="menu"
              className="fixed inset-x-3 bottom-3 z-[100] max-h-[85vh] overflow-y-auto bg-white border border-border rounded-md shadow-lg"
            >
          <div className="px-4 py-3 bg-soft border-b border-border flex items-start justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-wider text-navy-700/60 font-semibold">
                How would you like to connect?
              </p>
              <p className="text-xs text-navy-700/60 mt-0.5">
                Pick whichever works for you.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="text-navy-700/60 hover:text-navy-900 -mr-1 -mt-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <a
            role="menuitem"
            href={`tel:${PHONE}`}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-soft border-b border-border transition-colors"
          >
            <Phone className="w-5 h-5 text-orange-600 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy-900">Call now</p>
              <p className="text-xs text-navy-700/60">
                {PHONE_DISPLAY} · 8am-6pm PT, Mon-Fri
              </p>
            </div>
          </a>

          <a
            role="menuitem"
            href={`sms:${PHONE}`}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-soft border-b border-border transition-colors"
          >
            <MessageSquare className="w-5 h-5 text-orange-600 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy-900">Text us</p>
              <p className="text-xs text-navy-700/60">Reply within 1 business hour</p>
            </div>
          </a>

          <a
            role="menuitem"
            href={BOOK_30}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-soft border-b border-border transition-colors"
          >
            <Calendar className="w-5 h-5 text-brand shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy-900">Book a 30-min call</p>
              <p className="text-xs text-navy-700/60">
                Live calendar — pick a slot, get a Google Meet invite
              </p>
            </div>
          </a>


          <a
            role="menuitem"
            href={`mailto:${EMAIL}`}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-soft transition-colors"
          >
            <Mail className="w-5 h-5 text-navy-700 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy-900">Just email us</p>
              <p className="text-xs text-navy-700/60 truncate">{EMAIL}</p>
            </div>
          </a>
            </div>
          </>,
          document.body,
        )}
    </div>
  );
}
