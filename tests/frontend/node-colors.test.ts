import { describe, expect, it } from "vitest";
import {
  AVAILABLE_COLORS,
  highlightColor,
} from "../../src/frontend/node-colors";
import { buildNodeSvg } from "../../src/frontend/NetworkGraphCard";

describe("host highlight colors", () => {
  it("only accepts colors from the palette", () => {
    expect(highlightColor("#ef4444")).toBe("#ef4444");
    expect(highlightColor("#123456")).toBeNull();
    expect(highlightColor('red" onload="x')).toBeNull();
    expect(highlightColor(undefined)).toBeNull();
    expect(AVAILABLE_COLORS.every((c) => highlightColor(c.value))).toBe(true);
  });

  it("draws the highlight as the card border", () => {
    const plain = decodeURIComponent(
      buildNodeSvg("web", "10.0.0.1:22", [], "online"),
    );
    const red = decodeURIComponent(
      buildNodeSvg("web", "10.0.0.1:22", [], "online", "#ef4444"),
    );
    expect(plain).not.toContain('stroke="#ef4444"');
    expect(red).toContain('stroke="#ef4444"');
  });

  it("ignores a color that is not in the palette", () => {
    const svg = decodeURIComponent(
      buildNodeSvg("web", "10.0.0.1:22", [], "online", '"/><script>'),
    );
    expect(svg).not.toContain("<script>");
  });
});
