import { useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { toast } from "sonner";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";
import authHero from "@/assets/hero-savanna.jpg";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "Sign In — LegadoSafaris" },
      { name: "description", content: "Sign in or create an account to book your Tanzania safari." },
    ],
  }),
});

function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { data: { full_name: fullName }, emailRedirectTo: window.location.origin },
      });
      if (error) toast.error(error.message);
      else toast.success("Check your email to confirm your account!");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) toast.error(error.message);
      else { toast.success("Welcome back!"); navigate({ to: "/" }); }
    }
    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) toast.error("Google sign in failed. Please try again.");
    setLoading(false);
  };

  return (
    <main className="min-h-screen relative">
      {/* Cinematic background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${authHero})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />

      <div className="relative pt-28 pb-16 px-4 flex items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <RevealOnScroll className="text-center mb-6">
            <p className="text-cinema-gold uppercase tracking-[0.3em] text-xs font-semibold mb-2">
              {isSignUp ? "Join the journey" : "Welcome back"}
            </p>
            <h1 className="text-editorial text-3xl md:text-4xl font-bold text-white italic">
              {isSignUp ? "Create your account" : "Sign in"}
            </h1>
          </RevealOnScroll>

          <Card className="glass-panel-strong border-white/10 rounded-3xl shadow-2xl">
            <CardHeader className="text-center pb-3">
              <CardTitle className="sr-only">Authentication</CardTitle>
              <p className="text-sm text-white/70">
                {isSignUp ? "Track bookings, save favorites, and more." : "Manage your safari bookings."}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                variant="outline"
                className="w-full bg-white text-black hover:bg-white/90 border-0 min-h-[48px] font-semibold"
                onClick={handleGoogleSignIn}
                disabled={loading}
              >
                Continue with Google
              </Button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/20" /></div>
                <div className="relative flex justify-center text-xs uppercase tracking-wider">
                  <span className="px-2 text-white/60 bg-[var(--cinema-bg)]">or</span>
                </div>
              </div>
              <form onSubmit={handleEmailAuth} className="space-y-3">
                {isSignUp && (
                  <div>
                    <Label htmlFor="auth-name" className="text-white/80">Full Name</Label>
                    <Input id="auth-name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" required className="mt-1 bg-white/10 border-white/20 text-white placeholder:text-white/40" />
                  </div>
                )}
                <div>
                  <Label htmlFor="auth-email" className="text-white/80">Email</Label>
                  <Input id="auth-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="mt-1 bg-white/10 border-white/20 text-white placeholder:text-white/40" />
                </div>
                <div>
                  <Label htmlFor="auth-password" className="text-white/80">Password</Label>
                  <Input id="auth-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required minLength={6} className="mt-1 bg-white/10 border-white/20 text-white placeholder:text-white/40" />
                </div>
                <Button type="submit" disabled={loading} className="w-full bg-safari-gradient text-white min-h-[48px] font-semibold shadow-glow-gold">
                  {loading ? "Loading..." : isSignUp ? "Create Account" : "Sign In"}
                </Button>
              </form>
              <p className="text-center text-sm text-white/70">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                <button onClick={() => setIsSignUp(!isSignUp)} className="text-cinema-gold font-medium hover:underline">
                  {isSignUp ? "Sign In" : "Sign Up"}
                </button>
              </p>
              <p className="text-center text-xs text-white/50 pt-2 border-t border-white/10">
                Just want to book? You can{" "}
                <Link to="/packages" className="underline hover:text-cinema-gold">browse packages</Link>{" "}
                and check out as a guest.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
