"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import {
  Lock,
  Unlock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldAlert,
  Loader2,
  ExternalLink,
  ShieldCheck,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloakedViewer } from "@/components/cloaked-viewer";
import { useI18n } from "@/components/providers/i18n-provider";

export default function PasswordGatePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { tr } = useI18n();

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockedTargetUrl, setUnlockedTargetUrl] = useState<string | null>(null);
  const [isCloaked, setIsCloaked] = useState(false);
  const [pathLockMode, setPathLockMode] = useState<string>("off");
  const [pathLockPrefix, setPathLockPrefix] = useState<string>("");
  const [pathLockMessage, setPathLockMessage] = useState<string>("");
  const [pathLockAction, setPathLockAction] = useState<string>("block");
  const [pathLockFallbackPath, setPathLockFallbackPath] = useState<string>("");
  const [hasUnlockPassword, setHasUnlockPassword] = useState<boolean>(false);
  const [gateToken, setGateToken] = useState<string | undefined>(undefined);
  const [metaTitle, setMetaTitle] = useState<string | null>(null);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setPasswordError(tr("Please enter the password.", "Veuillez saisir le mot de passe."));
      return;
    }

    setIsVerifying(true);
    setPasswordError(null);

    try {
      const res = await fetch(`/api/r/${slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: password.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        if (data.error === "QUOTA_REACHED" || data.error === "LINK_EXPIRED") {
          window.location.replace(data.fallbackUrl || `/r/${slug}/expired`);
          return;
        }
        if (data.error === "LINK_PAUSED") {
          window.location.replace(data.fallbackUrl || `/r/${slug}/paused`);
          return;
        }
        if (res.status === 401) {
          setPasswordError(
            tr(
              "Incorrect password. Please try again.",
              "Mot de passe incorrect. Veuillez réessayer."
            )
          );
        } else if (res.status === 404) {
          setPasswordError(tr("Link not found.", "Lien introuvable."));
        } else if (res.status === 429 || data.code === "RATE_LIMITED") {
          const retryAfter = res.headers.get("Retry-After");
          setPasswordError(
            retryAfter
              ? tr(
                  `Too many failed attempts. Please try again in ${retryAfter} seconds.`,
                  `Trop de tentatives infructueuses. Veuillez réessayer dans ${retryAfter} secondes.`
                )
              : tr(
                  "Too many failed attempts. Please try again shortly.",
                  "Trop de tentatives infructueuses. Veuillez réessayer dans quelques instants."
                )
          );
        } else if (res.status >= 500) {
          setPasswordError(
            tr(
              "Server error. Please try again.",
              "Erreur serveur. Veuillez réessayer."
            )
          );
        } else {
          setPasswordError(
            data.error || tr("Incorrect password.", "Mot de passe incorrect.")
          );
        }
        setIsVerifying(false);
        return;
      }

      setIsUnlocked(true);
      setUnlockedTargetUrl(data.targetUrl);
      setIsCloaked(Boolean(data.isCloaked));
      setPathLockMode(data.pathLockMode || "off");
      setPathLockPrefix(data.pathLockPrefix || "");
      setPathLockMessage(data.pathLockMessage || "");
      setPathLockAction(data.pathLockAction || "block");
      setPathLockFallbackPath(data.pathLockFallbackPath || "");
      setHasUnlockPassword(Boolean(data.hasUnlockPassword));
      setGateToken(typeof data.gateToken === "string" ? data.gateToken : undefined);
      setMetaTitle(data.metaTitle);
      setIsVerifying(false);

      if (!data.isCloaked && data.targetUrl) {
        window.location.replace(data.targetUrl);
      }
    } catch (err: any) {
      setPasswordError(
        tr(
          "Server communication error.",
          "Erreur de communication avec le serveur."
        )
      );
      setIsVerifying(false);
    }
  };

  // If unlocked and cloaked/isolated, display inside CloakedViewer
  if (isUnlocked && isCloaked && unlockedTargetUrl) {
    return (
      <CloakedViewer
        gateToken={gateToken}
        link={{
          slug,
          targetUrl: unlockedTargetUrl,
          metaTitle: metaTitle || slug,
          isCloaked: true,
          pathLockMode,
          pathLockPrefix,
          pathLockMessage,
          pathLockAction,
          pathLockFallbackPath,
          hasUnlockPassword,
        }}
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#0a0a0c] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-subtle rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Gate Card */}
      <div className="w-full max-w-md rounded-[10px] bg-[#121215] border border-[#222226] p-8 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-[10px] bg-brand-light border border-brand-subtle flex items-center justify-center mb-6 shadow-lg shadow-brand">
            <Lock className="w-8 h-8 text-brand" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1a1a1e] border border-[#27272b] text-[11px] font-mono text-brand mb-3">
            <span>/{slug}</span>
          </div>

          <h1 className="text-xl font-bold text-white mb-2 tracking-tight">
            {tr("Password Protected Link", "Lien protégé par mot de passe")}
          </h1>
          <p className="text-xs text-neutral-400 mb-6 max-w-xs leading-relaxed">
            {tr(
              "The author has secured this short link. Enter the required PIN or password to unlock destination.",
              "L'auteur a sécurisé ce lien court. Saisissez le code PIN ou le mot de passe requis pour accéder à la destination."
            )}
          </p>
        </div>

        <form onSubmit={handleUnlock} className="flex flex-col gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">
              {tr("Access Password / PIN", "Mot de passe / Code PIN d'accès")}
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError(null);
                }}
                placeholder={tr("Enter password...", "Saisissez le mot de passe...")}
                autoFocus
                className={`w-full px-4 py-3 rounded-[10px] bg-[#1a1a1e] border text-sm text-white placeholder-neutral-500 transition-all outline-none pr-11 ${
                  passwordError
                    ? "border-red-500/80 focus:border-red-500 ring-2 ring-red-500/20"
                    : "border-[#2a2a30] focus:border-brand focus:ring-2 focus:ring-brand-subtle"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors cursor-pointer p-1"
                aria-label={
                  showPassword
                    ? tr("Hide password", "Masquer le mot de passe")
                    : tr("Show password", "Afficher le mot de passe")
                }
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {passwordError && (
              <div className="flex items-center gap-1.5 mt-2 text-xs text-red-400 animate-in fade-in duration-200">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}
          </div>

          <Button
            type="submit"
            disabled={isVerifying || !password.trim()}
            className="w-full h-11 rounded-[10px] bg-brand hover:bg-brand-hover text-white font-semibold text-sm shadow-lg shadow-brand transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isVerifying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{tr("Verifying...", "Vérification...")}</span>
              </>
            ) : (
              <>
                <Unlock className="w-4 h-4" />
                <span>{tr("Unlock & Continue", "Déverrouiller et continuer")}</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </>
            )}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-[#1e1e24] flex items-center justify-center text-[11px] text-neutral-500 gap-1.5">
          <span>{tr("Secured by", "Sécurisé par")}</span>
          <span className="font-semibold text-neutral-400">LShorter Edge Gate</span>
        </div>
      </div>
    </div>
  );
}
