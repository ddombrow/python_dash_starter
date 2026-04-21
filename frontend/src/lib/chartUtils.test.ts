import { describe, expect, it } from "vitest";
import {
  constructCategoryColors,
  getColorClassName,
  getYAxisDomain,
  hasOnlyOneValueForKey,
} from "./chartUtils";

describe("constructCategoryColors", () => {
  it("maps categories to colors in order", () => {
    const result = constructCategoryColors(["a", "b"], ["blue", "emerald"]);
    expect(result.get("a")).toBe("blue");
    expect(result.get("b")).toBe("emerald");
  });

  it("wraps around when there are more categories than colors", () => {
    const result = constructCategoryColors(["a", "b", "c"], ["blue", "emerald"]);
    expect(result.get("c")).toBe("blue");
  });
});

describe("getColorClassName", () => {
  it("returns the correct class for a known color and type", () => {
    expect(getColorClassName("blue", "bg")).toBe("bg-blue-500");
    expect(getColorClassName("emerald", "stroke")).toBe("stroke-emerald-500");
  });

  it("falls back to gray for an unknown color", () => {
    expect(getColorClassName("unknown" as never, "text")).toBe("text-gray-500");
  });
});

describe("getYAxisDomain", () => {
  it("returns [0, auto] by default", () => {
    expect(getYAxisDomain(false, undefined, undefined)).toEqual([0, "auto"]);
  });

  it("uses auto min when autoMinValue is true", () => {
    expect(getYAxisDomain(true, undefined, undefined)).toEqual(["auto", "auto"]);
  });

  it("respects explicit min and max values", () => {
    expect(getYAxisDomain(false, 10, 100)).toEqual([10, 100]);
  });
});

describe("hasOnlyOneValueForKey", () => {
  it("returns true when only one object has the key", () => {
    const data = [{ x: 1 }, { y: 2 }];
    expect(hasOnlyOneValueForKey(data, "x")).toBe(true);
  });

  it("returns false when more than one object has the key", () => {
    const data = [{ x: 1 }, { x: 2 }];
    expect(hasOnlyOneValueForKey(data, "x")).toBe(false);
  });

  it("returns true for an empty array", () => {
    expect(hasOnlyOneValueForKey([], "x")).toBe(true);
  });
});
