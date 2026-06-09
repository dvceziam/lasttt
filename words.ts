import wordList from "@/data/words.json"

export const WORDS: string[] = wordList as string[]

export type SearchMode = "awalan" | "akhiran"

const normalize = (s: string) => s.trim().toLowerCase().replace(/[^a-z-]/g, "")

export function searchWords(query: string, mode: SearchMode): string[] {
  const q = normalize(query)
  if (!q) return []
  if (mode === "awalan") {
    return WORDS.filter((w) => w.startsWith(q))
  }
  return WORDS.filter((w) => w.endsWith(q))
}

// A handful of common starter letters/syllables to surface as "popular"
export const POPULAR: string[] = [
  "ka",
  "ta",
  "ma",
  "sa",
  "ba",
  "pe",
  "ber",
  "se",
  "me",
  "ter",
  "ra",
  "la",
]
