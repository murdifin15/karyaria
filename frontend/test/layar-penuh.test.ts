import { describe, expect, it } from "vitest";
import { hitungRasio, langsungPenuh, tampilMendatar } from "../src/layar-penuh.ts";

const dua = { keyboard: "Panah", sentuh: "Tombol di layar" };
const keyboardSaja = { keyboard: "Panah", sentuh: null };

describe("layar mendatar", () => {
  it("menghitung rasio", () => {
    expect(hitungRasio("16:9")).toBeCloseTo(1.778, 3);
    expect(hitungRasio("9:16")).toBeCloseTo(0.5625);
  });

  it("hanya untuk game yang melebar", () => {
    expect(tampilMendatar({ rasio: "16:9" }, true)).toBe(true);
    expect(tampilMendatar({ rasio: "4:3" }, true)).toBe(true);
    expect(tampilMendatar({ rasio: "1:1" }, true)).toBe(false);
    expect(tampilMendatar({ rasio: "9:16" }, true)).toBe(false);
  });

  it("tidak mengubah laptop", () => {
    expect(tampilMendatar({ rasio: "16:9" }, false)).toBe(false);
    expect(langsungPenuh({ rasio: "16:9", kontrol: dua }, false)).toBe(false);
  });

  it("tidak menutupi pemberitahuan game yang butuh keyboard", () => {
    expect(langsungPenuh({ rasio: "16:9", kontrol: dua }, true)).toBe(true);
    expect(langsungPenuh({ rasio: "16:9", kontrol: keyboardSaja }, true)).toBe(false);
  });
});
