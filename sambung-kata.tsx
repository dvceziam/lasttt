"use client"

import { useMemo, useState } from "react"
import { Copy, Heart, Search, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useFavorites } from "@/hooks/use-favorites"
import { POPULAR, searchWords, type SearchMode } from "@/lib/words"
import { cn } from "@/lib/utils"
import { WordChip } from "@/components/word-chip"

const PAGE_SIZE = 60

export function SambungKata() {
  const [query, setQuery] = useState("")
  const [mode, setMode] = useState<SearchMode>("awalan")
  const [page, setPage] = useState(0)
  const [reportWord, setReportWord] = useState<string | null>(null)
  const { favorites, toggle, has, clear } = useFavorites()
  const [showFavorites, setShowFavorites] = useState(false)

  const results = useMemo(() => searchWords(query, mode), [query, mode])

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages - 1)
  const pageResults = results.slice(
    safePage * PAGE_SIZE,
    safePage * PAGE_SIZE + PAGE_SIZE,
  )

  function handleQuery(v: string) {
    setQuery(v)
    setPage(0)
  }

  function handleMode(m: SearchMode) {
    setMode(m)
    setPage(0)
  }

  function copyWord(word: string) {
    navigator.clipboard.writeText(word)
    toast.success(`"${word}" disalin!`)
  }

  function copyAll() {
    if (results.length === 0) return
    navigator.clipboard.writeText(results.join(", "))
    toast.success(`${results.length} kata disalin!`)
  }

  function confirmReport() {
    if (reportWord) {
      toast.success("Report terkirim. Terima kasih! 🙏")
      setReportWord(null)
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24">
      {/* Search card */}
      <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => handleQuery(e.target.value)}
            placeholder={
              mode === "awalan"
                ? "Ketik awalan kata, mis. 'ka'"
                : "Ketik akhiran kata, mis. 'an'"
            }
            aria-label="Cari kata"
            autoFocus
            className="h-14 w-full rounded-2xl border border-input bg-background pl-12 pr-4 font-mono text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30"
          />
        </div>

        {/* Mode toggle */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1.5">
          {(["awalan", "akhiran"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleMode(m)}
              className={cn(
                "flex h-10 items-center justify-center rounded-xl text-sm font-semibold capitalize transition-all",
                mode === m
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Popular */}
        <div className="mt-5">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <Sparkles className="size-3.5 text-accent" />
            Populer
          </div>
          <div className="flex flex-wrap gap-2">
            {POPULAR.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleQuery(p)}
                className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs font-medium text-secondary-foreground transition-colors hover:border-primary/50 hover:bg-primary/10"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Favorites toggle bar */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowFavorites((s) => !s)}
          className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:border-destructive/40"
        >
          <Heart
            className={cn(
              "size-4",
              favorites.length > 0 && "fill-destructive text-destructive",
            )}
          />
          Favorit
          <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-bold">
            {favorites.length}
          </span>
        </button>

        {results.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={copyAll}
            className="rounded-full bg-transparent"
          >
            <Copy className="size-4" />
            Salin Semua
          </Button>
        )}
      </div>

      {/* Favorites list */}
      {showFavorites && (
        <section className="mt-3 rounded-2xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-card-foreground">
              Kata Favorit
            </h2>
            {favorites.length > 0 && (
              <button
                type="button"
                onClick={clear}
                className="text-xs font-medium text-destructive hover:underline"
              >
                Hapus Semua
              </button>
            )}
          </div>
          {favorites.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Belum ada kata favorit. Tekan ikon hati pada kata untuk
              menyimpannya.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {favorites.map((w) => (
                <WordChip
                  key={w}
                  word={w}
                  query=""
                  mode={mode}
                  isFavorite
                  onToggleFavorite={() => toggle(w)}
                  onCopy={() => copyWord(w)}
                  onReport={() => setReportWord(w)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Results */}
      <section className="mt-4">
        {query.trim() === "" ? (
          <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
            <p className="text-base font-medium text-foreground">
              Mulai mengetik untuk mencari kata
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Cari berdasarkan {mode} kata
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
            <p className="text-base font-medium text-foreground">
              Tidak ada kata ditemukan
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Coba kata kunci lain.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground">
                  {results.length.toLocaleString("id-ID")}
                </span>{" "}
                kata ditemukan
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                Hal. {safePage + 1}/{totalPages}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {pageResults.map((w) => (
                <WordChip
                  key={w}
                  word={w}
                  query={query}
                  mode={mode}
                  isFavorite={has(w)}
                  onToggleFavorite={() => toggle(w)}
                  onCopy={() => copyWord(w)}
                  onReport={() => setReportWord(w)}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full bg-transparent"
                  disabled={safePage === 0}
                  onClick={() => setPage(0)}
                >
                  «
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full bg-transparent"
                  disabled={safePage === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                >
                  ‹
                </Button>
                <span className="px-2 font-mono text-sm font-medium text-foreground">
                  {safePage + 1} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full bg-transparent"
                  disabled={safePage >= totalPages - 1}
                  onClick={() =>
                    setPage((p) => Math.min(totalPages - 1, p + 1))
                  }
                >
                  ›
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full bg-transparent"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => setPage(totalPages - 1)}
                >
                  »
                </Button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Report dialog */}
      <Dialog
        open={reportWord !== null}
        onOpenChange={(o) => !o && setReportWord(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              🚩 Laporkan Kata Tidak Valid?
            </DialogTitle>
            <DialogDescription>
              Yakin kata{" "}
              <span className="font-mono font-semibold text-foreground">
                {reportWord}
              </span>{" "}
              tidak bisa dipakai di map Sambung Kata? Reportmu membantu kami
              membersihkan database. 🙏
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReportWord(null)}>
              Batal
            </Button>
            <Button onClick={confirmReport}>Ya, Laporkan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
