const COVER_TONES = [
  "bg-cover-clay",
  "bg-cover-linen",
  "bg-cover-terracotta",
  "bg-cover-sage",
  "bg-cover-taupe",
  "bg-cover-olive",
  "bg-cover-sand",
  "bg-cover-stone",
] as const;

export function getCoverTone(id: number): string {
  return COVER_TONES[Math.abs(id) % COVER_TONES.length];
}
