"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Loader2, Pencil, Trash2 } from "lucide-react";
import { deleteRegion, moveRegion } from "./actions";

/** Reorder, edit and delete buttons for one row of Admin → Regions. */
export function RegionRowActions({ id, name, first, last }: { id: string; name: string; first: boolean; last: boolean }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const run = (action: () => Promise<unknown>) =>
    startTransition(async () => {
      await action();
      router.refresh();
    });

  const button = "rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30";
  return (
    <div className="flex items-center gap-1">
      {pending && <Loader2 className="h-4 w-4 animate-spin text-slate-400" />}
      <button type="button" className={button} disabled={first || pending} onClick={() => run(() => moveRegion(id, "up"))} aria-label={`Move ${name} up`}>
        <ArrowUp className="h-4 w-4" />
      </button>
      <button type="button" className={button} disabled={last || pending} onClick={() => run(() => moveRegion(id, "down"))} aria-label={`Move ${name} down`}>
        <ArrowDown className="h-4 w-4" />
      </button>
      <Link href={`/admin/regions/${id}`} className={button} aria-label={`Edit ${name}`}>
        <Pencil className="h-4 w-4" />
      </Link>
      <button
        type="button"
        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-30"
        disabled={pending}
        onClick={() => {
          if (confirm(`Delete the region "${name}"? Its trips stay published but are no longer grouped under it, and its page goes offline.`)) {
            run(() => deleteRegion(id));
          }
        }}
        aria-label={`Delete ${name}`}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
