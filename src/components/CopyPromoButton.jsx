"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyPromoButton({ code }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `Copied ${code}` : `Copy promo code ${code}`}
      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:focus-visible:ring-[#52B788] dark:focus-visible:ring-offset-[#13221A] ${
        copied
          ? "border-[#40916C] bg-[#40916C] text-[#FAF9F6] dark:border-[#52B788] dark:bg-[#52B788] dark:text-[#0F1A14]"
          : "border-[#1B4332]/20 bg-[#F1F5F2] text-[#1B4332] hover:border-[#40916C] hover:bg-[#40916C]/15 dark:border-[#52B788]/30 dark:bg-[#16261D] dark:text-[#E8F3EC] dark:hover:bg-[#52B788]/20"
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy Code</span>
        </>
      )}
    </button>
  );
}
