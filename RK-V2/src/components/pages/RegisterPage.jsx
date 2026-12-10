import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Seo from "@/components/Seo";

export default function RegisterPage() {
  const { register } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;

    setIsSubmitting(true);
    try {
      const createdUser = await register({ name, email, password });
      if (!createdUser) return;

      navigate(from, { replace: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12 font-mono">
      <Seo
        title="Create Account — Rumah Keyboard"
        description="Daftar akun pelanggan Rumah Keyboard."
        canonicalPath="/register"
        noIndex
      />
      <div className="border border-brand-900 bg-brand-700 p-6 sm:p-8">
        <div className="mb-6 border-b border-brand-900/20 pb-4">
          <p className="text-xs uppercase tracking-widest opacity-70">
            RUMAH KEYBOARD // NEW CUSTOMER
          </p>
          <h1 className="mt-1 text-2xl font-bold uppercase tracking-tight">
            Create Account
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="register-name"
              className="text-xs font-bold uppercase tracking-wider"
            >
              Full Name
            </Label>
            <Input
              id="register-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-none border-brand-900 bg-transparent focus-visible:ring-0"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="register-email"
              className="text-xs font-bold uppercase tracking-wider"
            >
              Email
            </Label>
            <Input
              id="register-email"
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
              htmlFor="register-password"
              className="text-xs font-bold uppercase tracking-wider"
            >
              Password
            </Label>
            <Input
              id="register-password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="At least 6 characters"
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
            {isSubmitting ? "Creating Account..." : "Register"}
          </Button>
        </form>

        <div className="mt-6 border-t border-brand-900/20 pt-4 text-xs">
          <span className="opacity-75">Already have an account? </span>
          <Link
            to="/login"
            state={{ from: location.state?.from }}
            className="font-bold uppercase underline underline-offset-4 hover:opacity-75"
          >
            Sign In
          </Link>
        </div>
      </div>
    </section>
  );
}
