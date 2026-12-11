// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from "../types.ts";

export const kategoriBeskrivning: Record<Kategori, string> = {
  Verktyg: "Verktyg börjar på V",
  Sport: "Sport börjar på S",
  Fest: "Fest börjar på F",
  Trädgård: "Trädgård börjar på T",
  Teknik: "Teknik börjar också på T",
};

// UPPGIFT: returnera beskrivningen för kategorin
export function beskrivKategori(kategori: Kategori): string {
  void kategori;
  return kategoriBeskrivning[kategori];
}
