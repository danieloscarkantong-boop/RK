import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Seo from "@/components/Seo";

export default function LoginPage() {
  const { login, currentUser } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const from = location.state?.from?.pathname;

  // If already signed in, don't keep them stuck on /login
  useEffect(() => {
    if (!currentUser) return;
    if (from) {
      navigate(from, { replace: true });
    } else if (currentUser.role === "admin") {
      navigate("/admin", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  }, [currentUser, from, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setIsSubmitting(true);
    try {
      const user = await login(email, password);
      if (!user) return;

      if (from) {
        navigate(from, { replace: true });
      } else if (user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12 font-mono">
      <Seo
        title="Sign In — Rumah Keyboard"
        description="Masuk ke akun Rumah Keyboard Anda untuk mengelola profil dan pesanan."
        canonicalPath="/login"
        noIndex
      />
      <div className="border border-brand-900 bg-brand-700 p-6 sm:p-8">
        <div className="mb-6 border-b border-brand-900/20 pb-4">
          <p className="text-xs uppercase tracking-widest opacity-70">
            RUMAH KEYBOARD // AUTH
          </p>
          <h1 className="mt-1 text-2xl font-bold uppercase tracking-tight">
            Sign In
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="login-email"
              className="text-xs font-bold uppercase tracking-wider"
            >
              Email
            </Label>
            <Input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-none border-brand-900 bg-transparent focus-visible:ring-0"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="login-password"
              className="text-xs font-bold uppercase tracking-wider"
            >
              Password
            </Label>
            <Input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-none border-brand-900 bg-transparent focus-visible:ring-0"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-none border border-brand-900 bg-brand-900 text-xs font-bold uppercase tracking-widest text-white hover:bg-transparent hover:text-brand-900"
          >
            {isSubmitting ? "Signing In..." : "Login"}
          </Button>
        </form>

        <div className="mt-6 border-t border-brand-900/20 pt-4 text-xs">
          <span className="opacity-75">Customer without an account? </span>
          <Link
            to="/register"
            state={{ from: location.state?.from }}
            className="font-bold uppercase underline underline-offset-4 hover:opacity-75"
          >
            Register Here
          </Link>
        </div>
      </div>
    </section>
  );
}
