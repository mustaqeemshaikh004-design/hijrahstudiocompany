import { ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { STUDIO_EASE } from './MotionPrimitives';

interface FounderAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: (token: string, email: string) => void;
}

export function FounderAuthModal({
  isOpen,
  onClose,
  onAuthenticated,
}: FounderAuthModalProps) {
  const [email, setEmail] = useState('mustaqeemshaikh004@gmail.com');
  const [passkey, setPasskey] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needsConfig, setNeedsConfig] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setNeedsConfig(false);
    setSubmitting(true);

    try {
      const response = await fetch('/api/founder/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), passkey }),
      });

      const rawText = await response.text();
      let data: {
        authorized?: boolean;
        configured?: boolean;
        token?: string;
        email?: string;
        error?: string;
      } = {};

      try {
        data = rawText ? (JSON.parse(rawText) as typeof data) : {};
      } catch {
        setErrorMsg(
          `Verification service returned an unexpected response (HTTP ${response.status}). Redeploy or restart the server and ensure FOUNDER_PASSKEY is set.`
        );
        return;
      }

      if (!response.ok || !data.authorized || !data.token) {
        if (data.configured === false) {
          setNeedsConfig(true);
        }
        setErrorMsg(data.error || 'Verification failed. Check your email and passkey.');
        return;
      }

      setPasskey('');
      onAuthenticated(data.token, data.email || email.trim());
      onClose();
    } catch {
      setErrorMsg('Network error reaching verification service. Check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="founder-auth-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: STUDIO_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: STUDIO_EASE }}
            className="bg-surface-container-lowest rounded-2xl border border-outline-variant/70 p-6 sm:p-8 max-w-md w-full shadow-2xl relative"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/40 pb-3 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-secondary tracking-wider block">
                    Restricted Studio Control
                  </span>
                  <h3
                    id="founder-auth-title"
                    className="font-display text-xl text-on-surface tracking-tight"
                  >
                    Founder Verification
                  </h3>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close founder verification dialog"
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
              Public visitors can browse and watch the Purpose Film, while homepage video
              uploads and studio edits are restricted to the Founding Director.
            </p>

            <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-3.5">
              <div>
                <label
                  htmlFor="founder-email"
                  className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                >
                  Founder Email *
                </label>
                <input
                  id="founder-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="mustaqeemshaikh004@gmail.com"
                  required
                  className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/70 rounded-lg text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="founder-passkey"
                  className="block font-mono text-[11px] uppercase text-on-surface-variant mb-1"
                >
                  Founder Passkey *
                </label>
                <input
                  id="founder-passkey"
                  type="password"
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  placeholder="Enter private founder passkey"
                  required
                  autoFocus
                  className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/70 rounded-lg text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-error-container text-on-error-container text-xs leading-relaxed"
                >
                  <p className="font-medium">{errorMsg}</p>
                  {needsConfig && (
                    <p className="mt-1 font-mono text-[11px] opacity-90">
                      Env vars: FOUNDER_PASSKEY (and optional FOUNDER_EMAIL)
                    </p>
                  )}
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-3 mt-1 border-t border-outline-variant/40">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-on-surface-variant text-sm hover:text-on-surface cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-secondary transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  {submitting ? 'Verifying…' : 'Unlock Studio'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
