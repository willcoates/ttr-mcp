import { describe, expect, it } from "vitest";
import { getCogHealth } from "../src/cog";

describe("getCogHealth", () => {
  it.each([
    [1, 6],
    [2, 12],
    [11, 156],
    [12, 196],
    [20, 476],
  ])("should return the cog's health when given level $0", (level, expectedHealth) => {
    const health = getCogHealth(level);
    expect(health).toBe(expectedHealth);
  });

  it.each([0, 21])("should throw an exception when given level $0", (level) => {
    const act = () => getCogHealth(level);
    expect(act).toThrow(RangeError);
  });
});
