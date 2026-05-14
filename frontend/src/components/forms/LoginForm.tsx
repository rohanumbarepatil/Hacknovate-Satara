import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authService } from "@/services/authService";

const getErrorMessage = (code?: string) => {
  if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential")
    return "Invalid email or password.";
  if (code === "auth/email-already-in-use") return "Email already registered. Please login.";
  if (code === "auth/weak-password") return "Password must be at least 6 characters.";
  if (code === "auth/too-many-requests") return "Too many attempts. Try again later.";
  if (code === "auth/popup-closed-by-user") return "";
  return "Something went wrong. Please try again.";
};

export const LoginForm = () => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((s) => ({ ...s, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) { setError("Email and password are required."); return; }
    if (mode === "register" && !form.name) { setError("Name is required."); return; }
    try {
      setLoading(true);
      if (mode === "login") await authService.login(form.email, form.password);
      else await authService.register(form.email, form.password, form.name);
    } catch (err: unknown) {
      setError(getErrorMessage((err as { code?: string })?.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    try {
      setGoogleLoading(true);
      await authService.loginWithGoogle();
    } catch (err: unknown) {
      setError(getErrorMessage((err as { code?: string })?.code));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!form.email) { setError("Enter your email above first."); return; }
    try {
      await authService.resetPassword(form.email);
      setResetSent(true);
      setError("");
    } catch {
      setError("Could not send reset email. Check the address.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex rounded-xl bg-white/5 p-1">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setMode(m); setError(""); setResetSent(false); }}
            className={`flex-1 rounded-lg py-1.5 text-sm font-medium transition ${
              mode === m ? "bg-white/10 text-offwhite" : "text-silver-gray hover:text-offwhite"
            }`}
          >
            {m === "login" ? "Login" : "Create Account"}
          </button>
        ))}
      </div>

      {resetSent && (
        <p className="rounded-xl bg-emerald-500/15 px-4 py-2 text-sm text-emerald-400">
          Password reset email sent! Check your inbox.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        {mode === "register" && (
          <div>
            <label className="mb-1 block text-sm text-silver-gray">Full Name</label>
            <Input placeholder="John Doe" value={form.name} onChange={set("name")} />
          </div>
        )}
        <div>
          <label className="mb-1 block text-sm text-silver-gray">Email</label>
          <Input type="email" placeholder="you@city.org" value={form.email} onChange={set("email")} />
        </div>
        <div>
          <label className="mb-1 block text-sm text-silver-gray">Password</label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={form.password}
              onChange={set("password")}
              className="pr-10"
            />
            <button
              type="button"
              className="absolute right-3 top-2.5 text-silver-gray"
              onClick={() => setShowPassword((s) => !s)}
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>
        {mode === "login" && (
          <div className="text-right">
            <button type="button" className="text-xs text-aiblue hover:underline" onClick={handleForgotPassword}>
              Forgot password?
            </button>
          </div>
        )}
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Loader2 className="size-4 animate-spin" /> : mode === "login" ? "Secure Login" : "Create Account"}
        </Button>
      </form>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-silver-gray">or</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <Button type="button" variant="outline" className="w-full gap-2" onClick={handleGoogle} disabled={googleLoading}>
        {googleLoading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <svg className="size-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
        )}
        Continue with Google
      </Button>
    </div>
  );
};
