"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText?: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText = "Close",
  onContinue,
}: SuccessMessageProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onContinue();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onContinue]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      onClick={onContinue}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-7 sm:p-8 text-center text-slate-900 shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onContinue}
          aria-label="Close popup"
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
        </div>

        <h2
          id="success-modal-title"
          className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3"
        >
          {title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
          {message}
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="w-full sm:w-auto px-10 py-3 rounded-lg bg-[#00418d] hover:bg-[#042578] text-white font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
