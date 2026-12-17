import { useState } from "react";

const COPIED_FEEDBACK_MS = 2000;

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/**
 * Copies `url` to the clipboard and shows a check mark for a moment.
 */
function CopyLinkButton({ url }) {
  const [isCopied, setIsCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS);
    } catch {
      alert("คัดลอกลิงก์ไม่สำเร็จ");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={isCopied ? "คัดลอกแล้ว" : "คัดลอกลิงก์"}
      aria-label="คัดลอกลิงก์"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary text-primary hover:bg-sky-50"
    >
      {isCopied ? <CheckIcon /> : <LinkIcon />}
    </button>
  );
}

export default CopyLinkButton;
