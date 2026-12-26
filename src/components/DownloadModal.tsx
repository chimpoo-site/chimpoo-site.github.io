import { useEffect, useState, FormEvent } from 'react';
import { Check, Copy, X, AlertCircle, CheckCircle2, Smartphone } from 'lucide-react';
import { ChimpooAppIcon, PlayTriangleIcon } from './ChimpooLogo';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DownloadModal({ open, onClose }: DownloadModalProps) {
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#38BDF8]/20 bg-[#091020] text-[#F8FAFC] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#1E293B]">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Smartphone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
            <span>Android · Google Play Release</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="inline-flex items-center justify-center w-10 h-10 text-[#94A3B8] hover:text-white hover:bg-white/10 rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-4">
            <ChimpooAppIcon className="w-16 h-16 shrink-0" />
            <div className="space-y-1">
              <h2
                id="download-modal-title"
                className="font-display text-2xl font-semibold text-white"
              >
                Get CHIMPOO for Android
              </h2>
              <p className="text-sm text-[#94A3B8]">
                Android 9.0+ · Verified community · Free to join
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-[#1E293B] bg-[#050811] space-y-3">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-[#CBD5E1] font-medium">
                Google Play Store Link
              </span>
              <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                18+ Only
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Open Google Play on your Android phone or enter your email below to receive the direct install link.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#0F1E38] hover:bg-[#162B4D] border border-[#38BDF8]/25 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                    <span>Invite Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy App Link</span>
                  </>
                )}
              </button>
              <a
                href="https://play.google.com/store/apps"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-gradient-to-r from-[#0284C7] via-[#1D4ED8] to-[#1E40AF] hover:brightness-110 rounded-lg transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <PlayTriangleIcon className="w-4 h-4" />
                <span>Open Google Play</span>
              </a>
            </div>
          </div>

          {submitted ? (
            <div
              className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/30 flex items-start gap-3"
              role="status"
            >
              <CheckCircle2
                className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <p className="font-medium text-white">
                  Install link queued for {email}
                </p>
                <p className="text-xs text-[#CBD5E1]">
                  City selected: {city}. You can also contact{' '}
                  <a
                    href="mailto:chimpoodatingapp@gmail.com"
                    className="underline text-[#38BDF8]"
                  >
                    chimpoodatingapp@gmail.com
                  </a>{' '}
                  for priority Android access.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 space-y-1.5">
                  <label
                    htmlFor="download-email"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Send Android link to email
                  </label>
                  <input
                    id="download-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#050811] text-white placeholder:text-[#64748B] border border-[#1E293B] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="download-city"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    City
                  </label>
                  <select
                    id="download-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 min-h-[44px] text-sm bg-[#050811] text-white border border-[#1E293B] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  >
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Pune">Pune</option>
                    <option value="Other City">Other</option>
                  </select>
                </div>
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 min-h-[44px] text-sm font-semibold text-white bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] hover:brightness-110 rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                Send Me the Android Link
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
