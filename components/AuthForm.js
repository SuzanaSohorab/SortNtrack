"use client";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "./AuthProvider";
import { ErrorBox } from "./ui";

const googleId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

// Admin is not here: an admin account is created by the seed script or by another admin
const roles = [
  ["resident", "Resident", "I want to book pickups"],
  ["collector", "Collector", "I collect waste"],
];

// Used by both the login and the register page
export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const { setUser } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const googleBox = useRef(null);
  const formRef = useRef(null);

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

  // Keep ?next=... when switching between login and register
  const other = isRegister ? "/login" : "/register";
  const switchPage = (event) => {
    event.preventDefault();
    router.push(other + window.location.search);
  };

  const showGoogleButton = () => {
    window.google.accounts.id.initialize({
      client_id: googleId,
      callback: (response) => {
        // On the register page a new Google account also gets the chosen role
        const role = new FormData(formRef.current).get("role") || undefined;
        send("/auth/google", { credential: response.credential, role });
      },
    });
    window.google.accounts.id.renderButton(googleBox.current, { theme: "outline", size: "large", width: 300 });
  };

  return (
    <div className="card mx-auto max-w-sm">
      <h1 className="mb-4 text-2xl font-bold">{isRegister ? "Create account" : "Login"}</h1>
      <form ref={formRef} onSubmit={submit} className="space-y-3">
        {isRegister && <input className="input" name="name" placeholder="Full name" minLength={2} maxLength={60} required />}
        <input className="input" name="email" type="email" placeholder="Email" required />
        <input className="input" name="password" type="password" placeholder="Password" minLength={isRegister ? 8 : 1} maxLength={72} required />
        {isRegister && (
          <fieldset>
            <legend className="mb-1 text-sm font-medium">Register as</legend>
            <div className="grid grid-cols-2 gap-2">
              {roles.map(([value, label, text]) => (
                <label key={value} className="cursor-pointer rounded-lg border border-gray-300 p-3 text-sm has-checked:border-green-600 has-checked:bg-green-50">
                  <input type="radio" name="role" value={value} defaultChecked={value === "resident"} className="mr-2 accent-green-600" />
                  <span className="font-semibold">{label}</span>
                  <span className="block text-xs text-gray-500">{text}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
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
        <Link className="text-green-700" href={other} onClick={switchPage}>
          {isRegister ? "Already have an account? Login" : "New here? Register"}
        </Link>
      </p>
    </div>
  );
}
