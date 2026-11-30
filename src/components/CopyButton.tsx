import { useState } from "react";
import { Check } from "lucide-react";
import { CopyIcon } from "./icons";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }
  // Fallback for non-secure contexts
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  return Promise.resolve();
}

export default function CopyButton({ text, label = "Copy", className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      await copyToClipboard(text);
    } catch {
      /* clipboard blocked — fallback already attempted */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? "Copied" : `${label} code`}
      className={`group/copy relative flex items-center gap-1.5 rounded-full font-body text-xs font-medium transition-all duration-300 ${
        copied
          ? "bg-[#7cff67]/15 text-[#7cff67] ring-1 ring-[#7cff67]/40"
          : "bg-white/5 text-white/70 ring-1 ring-white/10 hover:bg-white/10 hover:text-white"
      } ${className}`}
    >
      <span className="relative h-4 w-4">
        <CopyIcon
          className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
            copied ? "scale-0 opacity-0" : "scale-100 opacity-100"
          }`}
        />
        <Check
          className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
            copied ? "scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
        />
      </span>
      {copied ? "Copied!" : label}
    </button>
  );
}
