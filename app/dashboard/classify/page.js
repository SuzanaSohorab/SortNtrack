"use client";
import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import { ErrorBox } from "@/components/ui";

// Make the photo small before upload: faster and cheaper
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8); // redrawing also removes location data
}

export default function Classify() {
  const [image, setImage] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function choose(event) {
    const file = event.target.files[0];
    setResult(null);
    setError("");
    setImage("");
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) return setError("Choose an image under 5 MB");
    try {
      setImage(await shrink(file));
    } catch {
      setError("This image could not be opened");
    }
  }

  async function classify() {
    setBusy(true);
    setError("");
    try {
      setResult(await api("/classify", { method: "POST", body: { image } }));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-md">
      <h1 className="mb-4 text-2xl font-bold">AI Waste Classifier</h1>
      <div className="card space-y-3">
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={choose} />
        {image && <img src={image} alt="Selected waste" className="max-h-64 rounded-lg" />}
        <button className="btn" disabled={!image || busy} onClick={classify}>{busy ? "Checking..." : "Classify"}</button>
        <ErrorBox message={error} />
        {result && (
          <div className="rounded-lg bg-green-50 p-3">
            <p className="font-bold">
              {result.unsure ? "Not sure. Maybe: " : ""}
              {CATEGORIES[result.category] || result.category} ({Math.round(result.confidence * 100)}%)
            </p>
            <p className="mt-1 text-sm">{result.tip}</p>
            <p className="mt-2 text-xs text-gray-500">AI can be wrong. Check the <Link className="underline" href="/guide">sorting guide</Link>.</p>
            {CATEGORIES[result.category] && <Link href="/services" className="btn mt-3 inline-block">Book a pickup</Link>}
          </div>
        )}
      </div>
    </div>
  );
}
