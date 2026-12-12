"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUp, ExternalLink, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { ImageUpload, type ImageUploadHandle } from "@/components/admin/trek-sections/ImageUpload";
import { RichTextEditor, type RichTextEditorHandle } from "@/components/admin/RichTextEditor";
import { INDEXABLE_MIN_WORDS, plainWords, regionSlugify, type RegionFaq } from "@/lib/region-page-utils";
import { createRegion, updateRegion, type RegionActionResult } from "./actions";

type CategoryOption = { id: string; name: string; slug: string };

export type RegionFormValues = {
  id?: string;
  categoryId: string;
  name: string;
  slug: string;
  pageEnabled: boolean;
  heading: string;
  intro: string;
  content: string;
  heroImage: string;
  metaTitle: string;
  metaDescription: string;
  faqs: RegionFaq[];
};

const input = "w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-100";
const label = "block text-xs font-medium text-slate-500 mb-1.5";

function Counter({ value, max }: { value: string; max: number }) {
  const n = value.length;
  return <span className={`text-[11px] ${n > max ? "font-semibold text-red-500" : "text-slate-400"}`}>{n}/{max}</span>;
}

export function RegionForm({
  mode,
  initial,
  categories,
  tripCount,
}: {
  mode: "create" | "edit";
  initial: RegionFormValues;
  categories: CategoryOption[];
  tripCount: number;
}) {
  const [values, setValues] = useState(initial);
  const [slugEdited, setSlugEdited] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const heroRef = useRef<ImageUploadHandle>(null);
  const editorRef = useRef<RichTextEditorHandle>(null);

  const set = <K extends keyof RegionFormValues>(key: K, value: RegionFormValues[K]) => setValues((v) => ({ ...v, [key]: value }));
  const category = categories.find((c) => c.id === values.categoryId);
  const words = plainWords(values.content);

  function setFaq(index: number, field: keyof RegionFaq, value: string) {
    set("faqs", values.faqs.map((f, i) => (i === index ? { ...f, [field]: value } : f)));
  }
  function moveItem<T>(list: T[], index: number, to: number): T[] {
    if (to < 0 || to >= list.length) return list;
    const next = [...list];
    [next[index], next[to]] = [next[to], next[index]];
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const [heroId, content] = await Promise.all([
        heroRef.current?.save() ?? Promise.resolve(null),
        editorRef.current?.processPendingImages() ?? Promise.resolve(values.content),
      ]);
      const fd = new FormData();
      fd.set("categoryId", values.categoryId);
      fd.set("name", values.name);
      fd.set("slug", values.slug);
      fd.set("pageEnabled", values.pageEnabled ? "true" : "false");
      fd.set("heading", values.heading);
      fd.set("intro", values.intro);
      fd.set("content", content);
      fd.set("heroImage", heroId || values.heroImage);
      fd.set("metaTitle", values.metaTitle);
      fd.set("metaDescription", values.metaDescription);
      fd.set("faqs", JSON.stringify(values.faqs.filter((f) => f.question.trim() && f.answer.trim())));
      // A successful save redirects to the list; a refused one returns why.
      const result: RegionActionResult | undefined = mode === "create" ? await createRegion(fd) : await updateRegion(values.id!, fd);
      if (result?.error) {
        setError(result.error);
        setSaving(false);
      }
    } catch (err) {
      // redirect() surfaces as a thrown navigation signal: not an error.
      if (err && typeof err === "object" && "digest" in err && String((err as { digest?: string }).digest).startsWith("NEXT_REDIRECT")) throw err;
      setError("The region could not be saved. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/regions" className="mb-2 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Regions
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">{mode === "create" ? "New Region" : `Edit ${initial.name}`}</h1>
          {mode === "edit" && category && (
            <p className="mt-1 text-sm text-slate-500">
              {tripCount} published {tripCount === 1 ? "trip" : "trips"} ·{" "}
              {values.pageEnabled && tripCount > 0 ? (
                <a href={`/${category.slug}/${initial.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-teal-600 hover:underline">
                  /{category.slug}/{initial.slug} <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span className="font-mono">/{category.slug}/{initial.slug}</span>
              )}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-600 disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {mode === "create" ? "Create Region" : "Save Changes"}
        </button>
      </div>

      {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      {/* ── Region ── */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-sm font-bold text-slate-900">Region</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Name *</label>
            <input
              className={input}
              required
              value={values.name}
              onChange={(e) => {
                const name = e.target.value;
                setValues((v) => ({ ...v, name, slug: slugEdited ? v.slug : regionSlugify(name) }));
              }}
              placeholder="e.g. Everest Region"
            />
            <p className="mt-1 text-xs text-slate-400">Shown in the menu, the listing filter and on each trip&apos;s breadcrumb.</p>
          </div>
          <div>
            <label className={label}>Category *</label>
            {mode === "create" ? (
              <select className={input} value={values.categoryId} onChange={(e) => set("categoryId", e.target.value)} required>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            ) : (
              <p className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm text-slate-600">{category?.name}</p>
            )}
          </div>
          <div>
            <label className={label}>Slug (page address)</label>
            <input
              className={`${input} font-mono`}
              value={values.slug}
              onChange={(e) => {
                setSlugEdited(true);
                set("slug", e.target.value);
              }}
              onBlur={() => set("slug", regionSlugify(values.slug || values.name))}
              placeholder="everest-region"
            />
            <p className="mt-1 text-xs text-slate-400">
              /{category?.slug || "category"}/{regionSlugify(values.slug || values.name) || "slug"}
              {mode === "edit" && " · changing it redirects the old address to the new one"}
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
            <input
              id="pageEnabled"
              type="checkbox"
              checked={values.pageEnabled}
              onChange={(e) => set("pageEnabled", e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600"
            />
            <label htmlFor="pageEnabled" className="text-sm text-slate-700">
              <span className="font-semibold">Show the region page</span>
              <span className="block text-xs text-slate-500">Off: the region still groups trips in the menu and filter, but has no page of its own.</span>
            </label>
          </div>
        </div>
      </section>

      {/* ── Page ── */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900">Page content</h2>
        <p className="mb-5 mt-1 text-xs text-slate-400">The page lists the region&apos;s trips automatically. What you write here goes around them.</p>
        <div className="space-y-4">
          <div>
            <label className={label}>Heading (H1)</label>
            <input className={input} value={values.heading} onChange={(e) => set("heading", e.target.value)} placeholder={values.name || "Everest Region Treks"} />
            <p className="mt-1 text-xs text-slate-400">What people search for, e.g. &quot;Everest Region Treks&quot;. Leave empty to use the name.</p>
          </div>
          <div>
            <label className={label}>Introduction</label>
            <textarea className={input} rows={2} value={values.intro} onChange={(e) => set("intro", e.target.value)} placeholder="One or two sentences shown under the heading." />
          </div>
          <div>
            <ImageUpload ref={heroRef} value={values.heroImage} onChange={(id) => set("heroImage", id)} label="Photo (optional, wide)" folder="mardi-treks/regions" />
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-500">Guide</label>
              <span className={`text-[11px] font-semibold ${words >= INDEXABLE_MIN_WORDS ? "text-emerald-600" : "text-amber-600"}`}>
                {words} words · {words >= INDEXABLE_MIN_WORDS ? "indexed by search engines" : `${INDEXABLE_MIN_WORDS - words} more to be indexed`}
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <RichTextEditor
                ref={editorRef}
                content={values.content}
                onChange={(html) => set("content", html)}
                placeholder="How to get there, the best routes, permits, seasons, what makes the region different… Use headings (H2) for sections and link to the trips you mention."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900">Frequently asked questions</h2>
        <p className="mb-5 mt-1 text-xs text-slate-400">Shown at the foot of the page and marked up for search results. Answer questions the guide does not.</p>
        <div className="space-y-3">
          {values.faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-slate-200 p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Q{i + 1}</span>
                <div className="ml-auto flex items-center gap-1">
                  <button type="button" onClick={() => set("faqs", moveItem(values.faqs, i, i - 1))} disabled={i === 0} className="rounded p-1 text-slate-400 hover:bg-slate-100 disabled:opacity-30" aria-label="Move up"><ArrowUp className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => set("faqs", moveItem(values.faqs, i, i + 1))} disabled={i === values.faqs.length - 1} className="rounded p-1 text-slate-400 hover:bg-slate-100 disabled:opacity-30" aria-label="Move down"><ArrowDown className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => set("faqs", values.faqs.filter((_, j) => j !== i))} className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-500" aria-label="Remove question"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
              <input className={`${input} mb-2`} value={faq.question} onChange={(e) => setFaq(i, "question", e.target.value)} placeholder="Question" />
              <textarea className={input} rows={3} value={faq.answer} onChange={(e) => setFaq(i, "answer", e.target.value)} placeholder="Answer" />
            </div>
          ))}
          <button
            type="button"
            onClick={() => set("faqs", [...values.faqs, { question: "", answer: "" }])}
            className="inline-flex items-center gap-1 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-600"
          >
            <Plus className="h-3 w-3" /> Add question
          </button>
        </div>
      </section>

      {/* ── SEO ── */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-sm font-bold text-slate-900">Search results</h2>
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-500">SEO title</label>
              <Counter value={values.metaTitle} max={60} />
            </div>
            <input className={input} value={values.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} placeholder={values.heading || values.name} />
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-500">Meta description</label>
              <Counter value={values.metaDescription} max={155} />
            </div>
            <textarea className={input} rows={2} value={values.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} placeholder="One sentence that makes someone searching click: what the region offers and what the page lists." />
          </div>
        </div>
      </section>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-600 disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {mode === "create" ? "Create Region" : "Save Changes"}
        </button>
        <Link href="/admin/regions" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-50">
          Cancel
        </Link>
      </div>
    </form>
  );
}
