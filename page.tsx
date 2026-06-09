import { SambungKata } from "@/components/sambung-kata"
import { SiteHeader } from "@/components/site-header"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <SambungKata />
      <footer className="border-t border-border px-4 py-8 text-center text-xs text-muted-foreground">
        <p>
          Dibuat untuk pemain Sambung Kata. Database kata dasar Bahasa
          Indonesia.
        </p>
      </footer>
    </main>
  )
}
