import axe from "axe-core";
import { expect } from "vitest";

/** Fails with readable messages when axe finds a problem. Contrast needs a real browser. */
export async function expectAccessible(root: Element = document.body) {
  const { violations } = await axe.run(root, {
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
  });
  expect(
    violations.map((v) => `${v.id}: ${v.help}\n${v.nodes.map((n) => n.html).join("\n")}`),
  ).toEqual([]);
}
