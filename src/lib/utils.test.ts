import { describe, expect, it } from "vitest";
import { formatINR } from "@/lib/utils";

describe("formatINR", () => {
  it("formats paise as Indian rupees", () => {
    expect(formatINR(125050)).toContain("1,251");
  });
});
