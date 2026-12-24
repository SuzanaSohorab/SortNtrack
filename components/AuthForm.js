"use client";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "./AuthProvider";
import { ErrorBox } from "./ui";

const googleId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

// Used by both the login and the register page
export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const { setUser } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const googleBox = useRef(null);

  // Go back to the page the user wanted before login
  const nextPage = () => {
    const next = new URLSearchParams(window.location.search).get("next");
    // Only allow paths inside our own site
    return next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/dashboard";
  };

  async function send(path, body) {
    setError("");
    setBusy(true);
    try {
      const data = await api(path, { method: "POST", body });
      setUser(data.user);
      router.push(nextPage());
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  const submit = (event) => {
    event.preventDefault();
    send(`/auth/${mode}`, Object.fromEntries(new FormData(event.target)));
  };

  const showGoogleButton = () => {
    window.google.accounts.id.initialize({
      client_id: googleId,
      callback: (response) => send("/auth/google", { credential: response.credential }),
    });
    window.google.accounts.id.renderButton(googleBox.current, { theme: "outline", size: "large", width: 300 });
  };

  return (
    <div className="card mx-auto max-w-sm">
      <h1 className="mb-4 text-2xl font-bold">{isRegister ? "Create account" : "Login"}</h1>
      <form onSubmit={submit} className="space-y-3">
        {isRegister && <input className="input" name="name" placeholder="Full name" minLength={2} maxLength={60} required />}
        <input className="input" name="email" type="email" placeholder="Email" required />
        <input className="input" name="password" type="password" placeholder="Password" minLength={isRegister ? 8 : 1} maxLength={72} required />
        <ErrorBox message={error} />
        <button className="btn w-full" disabled={busy}>{busy ? "Please wait..." : isRegister ? "Register" : "Login"}</button>
      </form>

      {googleId && (
        <>
          <p className="my-3 text-center text-xs text-gray-400">or</p>
          <div ref={googleBox} className="flex justify-center" />
          <Script src="https://accounts.google.com/gsi/client" onReady={showGoogleButton} />
        </>
      )}

      <p className="mt-4 text-center text-sm">
        <Link className="text-green-700" href={isRegister ? "/login" : "/register"}>
          {isRegister ? "Already have an account? Login" : "New here? Register"}
        </Link>
      </p>
    </div>
  );
}
