"use client"

import { ExternalLink, Puzzle } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="px-4 pt-10 pb-6 text-center sm:pt-14">
      <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/15 px-4 py-1.5 text-xs font-semibold text-accent-foreground">
        <span className="text-base leading-none">⚠️</span>
        Tidak semua kata di sini bisa dipakai di map Roblox Sambung Kata
      </div>

      <div className="flex items-center justify-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
          <Puzzle className="size-6" />
        </span>
        <h1 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Sambung Kata
        </h1>
      </div>

      <p className="mt-3 text-pretty text-sm text-muted-foreground sm:text-base">
        Cari kata berdasarkan{" "}
        <span className="font-semibold text-foreground">awalan</span> atau{" "}
        <span className="font-semibold text-foreground">akhiran</span> dengan
        cepat untuk memenangkan permainan.
      </p>

      <a
        href="https://whatsapp.com"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        🔔 Follow Saluran WhatsApp
        <ExternalLink className="size-4" />
      </a>
    </header>
  )
}
