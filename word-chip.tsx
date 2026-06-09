"use client"

import { Copy, Flag, Heart } from "lucide-react"
import { cn } from "@/lib/utils"

interface WordChipProps {
  word: string
  query: string
  mode: "awalan" | "akhiran"
  isFavorite: boolean
  onToggleFavorite: () => void
  onCopy: () => void
  onReport: () => void
}

export function WordChip({
  word,
  query,
  mode,
  isFavorite,
  onToggleFavorite,
  onCopy,
  onReport,
}: WordChipProps) {
  const q = query.trim().toLowerCase()
  let before = word
  let match = ""
  let after = ""

  if (q && mode === "awalan" && word.startsWith(q)) {
    match = word.slice(0, q.length)
    after = word.slice(q.length)
    before = ""
  } else if (q && mode === "akhiran" && word.endsWith(q)) {
    before = word.slice(0, word.length - q.length)
    match = word.slice(word.length - q.length)
    after = ""
  }

  return (
    <div className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2.5 transition-colors hover:border-primary/40 hover:bg-secondary/40">
      <span className="truncate font-mono text-sm tracking-tight text-card-foreground">
        {before}
        {match && (
          <span className="font-semibold text-primary">{match}</span>
        )}
        {after}
      </span>
      <div className="flex shrink-0 items-center gap-0.5">
        <button
          type="button"
          onClick={onCopy}
          aria-label={`Salin kata ${word}`}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Copy className="size-4" />
        </button>
        <button
          type="button"
          onClick={onReport}
          aria-label={`Laporkan kata ${word}`}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <Flag className="size-4" />
        </button>
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={
            isFavorite ? `Hapus ${word} dari favorit` : `Favoritkan ${word}`
          }
          className={cn(
            "rounded-md p-1.5 transition-colors hover:bg-accent/20",
            isFavorite
              ? "text-destructive"
              : "text-muted-foreground hover:text-destructive",
          )}
        >
          <Heart
            className={cn("size-4", isFavorite && "fill-current")}
          />
        </button>
      </div>
    </div>
  )
}
