"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Loader2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { login } from "@/lib/api/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  function validate() {
    const next: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Invalid email address";
    if (password.length < 8) next.password = "Password must contain at least 8 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!validate()) return;
    setLoading(true);
    try {
      await login({ email, password });
      router.push("/dashboard");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted px-4 py-12">
      <div className="w-full max-w-sm animate-rise">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-accent-lime font-display text-sm font-bold text-ink-950">
            F
          </span>
          <span className="font-display text-lg font-semibold text-ink-950">FormWise</span>
        </Link>

        <div className="rounded-2xl border border-line bg-white p-8 shadow-card">
          <h1 className="mb-1 font-display text-xl font-semibold text-ink-950">Log in</h1>
          <p className="mb-6 text-sm text-ink-600">Access your document workspace.</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />

            {formError && (
              <p role="alert" className="text-sm font-medium text-accent-rose">
                {formError}
              </p>
            )}

            <div className="flex items-center justify-between pt-1 text-sm">
              <Link href="#" className="text-ink-600 hover:text-ink-900">
                Forgot password
              </Link>
              <Link href="/register" className="font-medium text-brand-600 hover:text-brand-700">
                Create account
              </Link>
            </div>

            <Button type="submit" disabled={loading} className="mt-2 w-full">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {loading ? "Logging in..." : "Login"}
            </Button>
            <Button type="button" variant="secondary" className="w-full" onClick={() => router.push("/dashboard")}>
              Continue as demo user
            </Button>
          </form>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-ink-500">
          <ShieldCheck className="h-3.5 w-3.5" /> Your session is protected and access-controlled.
        </p>
      </div>
    </div>
  );
}
