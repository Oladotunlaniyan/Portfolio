"use client";

import { useEffect, useState, useRef } from "react";
import { X, Copy, Check, QrCode as QrIcon, HeartHandshake, ShieldCheck, Mail, ArrowUpRight, AlertCircle, Info } from "lucide-react";
import QRCode from "qrcode";
import { CIVIC_DONATION_CONFIG } from "@/lib/civic-tech-config";

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DonationModal({ isOpen, onClose }: DonationModalProps) {
  const [copied, setCopied] = useState(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"crypto" | "direct">("crypto");
  const modalRef = useRef<HTMLDivElement>(null);

  const address = CIVIC_DONATION_CONFIG.walletAddress;
  const network = CIVIC_DONATION_CONFIG.walletNetwork;
  const isAddressPlaceholder = !address || address === "[I WILL PROVIDE THIS]";

  // Generate QR code when address is available and valid
  useEffect(() => {
    let isMounted = true;

    if (!address || isAddressPlaceholder) {
      return;
    }

    QRCode.toDataURL(address, {
      width: 240,
      margin: 2,
      color: {
        dark: "#171717",
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (isMounted) {
          setQrCodeDataUrl(url);
        }
      })
      .catch(() => {
        if (isMounted) {
          setQrCodeDataUrl(null);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [address, isAddressPlaceholder]);

  // Handle ESC key and focus management
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    if (isAddressPlaceholder) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 shadow-2xl overflow-hidden transition-all duration-300 transform scale-100"
      >
        {/* Header */}
        <div className="relative p-6 sm:p-7 border-b border-neutral-100 dark:border-white/10">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
            <HeartHandshake className="w-4 h-4" />
            <span>Support Civic Tech</span>
          </div>

          <h2
            id="donation-modal-title"
            className="text-xl sm:text-2xl font-light text-neutral-900 dark:text-white tracking-tight"
          >
            Help me build more solutions for the public good.
          </h2>

          <p className="mt-2.5 text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
            Your support helps me maintain existing projects, develop new civic technology solutions, and make these tools accessible to more people.
          </p>
        </div>

        {/* Support Options Tabs */}
        <div className="flex border-b border-neutral-100 dark:border-white/10 px-6 pt-3 bg-neutral-50/50 dark:bg-neutral-900/40">
          <button
            onClick={() => setActiveTab("crypto")}
            className={`pb-3 px-3 text-xs font-medium tracking-wide border-b-2 transition-colors ${
              activeTab === "crypto"
                ? "border-neutral-900 dark:border-white text-neutral-900 dark:text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300"
            }`}
          >
            Cryptocurrency / Web3
          </button>
          <button
            onClick={() => setActiveTab("direct")}
            className={`pb-3 px-3 text-xs font-medium tracking-wide border-b-2 transition-colors ${
              activeTab === "direct"
                ? "border-neutral-900 dark:border-white text-neutral-900 dark:text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300"
            }`}
          >
            Direct Support &amp; Grants
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6">
          {activeTab === "crypto" ? (
            <div className="space-y-5">
              {/* Network Badge */}
              <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-200/60 dark:border-white/10">
                <span className="text-neutral-500 dark:text-neutral-400 font-light">
                  Wallet Network
                </span>
                <span className="font-mono font-medium text-neutral-900 dark:text-white">
                  {network}
                </span>
              </div>

              {/* QR Code Presentation */}
              <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/60 dark:border-white/10 text-center">
                {qrCodeDataUrl ? (
                  <div className="p-3 bg-white rounded-xl shadow-xs border border-neutral-200">
                    <img
                      src={qrCodeDataUrl}
                      alt="Wallet Address QR Code"
                      className="w-44 h-44 object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-44 h-44 rounded-xl border border-dashed border-neutral-300 dark:border-white/20 flex flex-col items-center justify-center p-4 text-neutral-400">
                    <QrIcon className="w-10 h-10 mb-2 opacity-50 stroke-[1.5]" />
                    <span className="text-xs font-mono text-center">
                      QR code will appear here once address is configured
                    </span>
                  </div>
                )}
                <span className="mt-3 text-xs text-neutral-500 dark:text-neutral-400 font-light">
                  Scan with your mobile wallet app
                </span>
              </div>

              {/* Wallet Address & Copy */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Recipient Wallet Address
                  </label>
                  {copied && (
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium animate-fadeIn">
                      <Check className="w-3.5 h-3.5" />
                      Copied to clipboard!
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-white/10">
                  <span className="flex-1 font-mono text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 truncate select-all px-2">
                    {address}
                  </span>
                  <button
                    onClick={handleCopy}
                    disabled={isAddressPlaceholder}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isAddressPlaceholder
                        ? "opacity-50 cursor-not-allowed bg-neutral-200 dark:bg-white/10 text-neutral-500"
                        : copied
                        ? "bg-emerald-600 text-white"
                        : "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-90"
                    }`}
                    title={isAddressPlaceholder ? "Awaiting wallet configuration" : "Copy address"}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Network Warning & Donor Verification Note */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <p className="text-xs leading-relaxed font-light">
                  <strong className="font-medium">Verify before sending:</strong> {CIVIC_DONATION_CONFIG.networkNotice}
                </p>
              </div>
            </div>
          ) : (
            /* Direct Support / Future Option */
            <div className="space-y-4 py-2">
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-200/60 dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-neutral-900 dark:text-white">
                  <ShieldCheck className="w-4 h-4 text-neutral-500" />
                  <span>Institutional Grants &amp; Fiscal Sponsorship</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                  If you are a foundation, civic institution, non-profit, or individual wishing to provide direct grant funding, infrastructure sponsorships (servers, hosting, APIs), or bank wire transfers for civic tech initiatives:
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Direct Contact
                </span>
                <a
                  href={`mailto:${CIVIC_DONATION_CONFIG.directSupportEmail}?subject=Civic%20Tech%20Support%20Enquiry`}
                  className="flex items-center justify-between p-3 rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-400 dark:hover:border-white/30 bg-white dark:bg-neutral-800/40 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                    <span className="text-xs sm:text-sm font-mono text-neutral-900 dark:text-white">
                      {CIVIC_DONATION_CONFIG.directSupportEmail}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-neutral-500 font-light pt-2">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>Custom payment methods or non-crypto rails will be listed here soon.</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-neutral-50 dark:bg-neutral-950/60 border-t border-neutral-100 dark:border-white/10 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 font-light">
          <span>100% applied toward civic tech maintenance &amp; research.</span>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-200/60 dark:hover:bg-white/10 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
