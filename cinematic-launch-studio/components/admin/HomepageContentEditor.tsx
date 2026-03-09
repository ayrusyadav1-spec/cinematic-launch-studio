"use client";

import { useState } from "react";
import type { HomepageContent } from "@/types/homepage";

export function HomepageContentEditor({ initialContent }: { initialContent: HomepageContent }) {
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState<string>("");
  const [saving, setSaving] = useState(false);

  const save = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setStatus("");

    try {
      const response = await fetch("/api/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content)
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        throw new Error(payload.error || "Failed to update homepage content");
      }

      setStatus("Homepage content updated");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="glass-panel rounded-2xl p-5">
      <h2 className="story-title text-2xl">Homepage Content</h2>
      <p className="mt-1 text-sm text-steel">Edit hero copy and pricing headline without redeploying.</p>
      <form onSubmit={save} className="mt-4 grid gap-3 md:grid-cols-2">
        <label className="md:col-span-2">
          <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Hero title</span>
          <input
            value={content.hero_title}
            onChange={(event) => setContent((current) => ({ ...current, hero_title: event.target.value }))}
            className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
          />
        </label>
        <label className="md:col-span-2">
          <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Hero subtitle</span>
          <textarea
            rows={3}
            value={content.hero_subtitle}
            onChange={(event) => setContent((current) => ({ ...current, hero_subtitle: event.target.value }))}
            className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
          />
        </label>
        <label>
          <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">CTA label</span>
          <input
            value={content.hero_cta_label}
            onChange={(event) => setContent((current) => ({ ...current, hero_cta_label: event.target.value }))}
            className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
          />
        </label>
        <label>
          <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">CTA link</span>
          <input
            value={content.hero_cta_link}
            onChange={(event) => setContent((current) => ({ ...current, hero_cta_link: event.target.value }))}
            className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
            placeholder="#pricing"
          />
        </label>
        <label className="md:col-span-2">
          <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Pricing headline</span>
          <input
            value={content.pricing_headline}
            onChange={(event) => setContent((current) => ({ ...current, pricing_headline: event.target.value }))}
            className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
          />
        </label>
        <div className="md:col-span-2 flex items-center gap-3">
          <button
            disabled={saving}
            className="rounded-lg border border-neon/40 bg-neon/10 px-4 py-2 text-sm hover:bg-neon/20 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save homepage content"}
          </button>
          {status ? <p className="text-sm text-neon">{status}</p> : null}
        </div>
      </form>
    </section>
  );
}
