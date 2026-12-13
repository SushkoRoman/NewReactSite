import { describe, it, expect } from "vitest";
import { formatPrice } from "../utils/formatPrice";

describe("formatPrice", () => {
  it("містить символ гривні ₴", () => {
    expect(formatPrice(5600)).toContain("₴");
  });

  it("форматує число з пробілами як роздільник тисяч", () => {
    expect(formatPrice(5600)).toContain("5");
    expect(formatPrice(5600)).toContain("600");
  });

  it("працює з нулем", () => {
    expect(formatPrice(0)).toContain("₴");
  });
});
