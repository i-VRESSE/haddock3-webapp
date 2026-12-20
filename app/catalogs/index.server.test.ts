import { describe, expect, test } from "vitest";

import { getCatalog } from "./index.server";

describe("getCatalog", () => {
  test.each(["easy", "expert", "guru"] as const)(
    "%s catalog has no deeprank module",
    (level) => {
      const ids = getCatalog(level).nodes.map((node) => node.id);
      expect(ids).not.toContain("deeprank");
      expect(ids).toContain("dnascan");
    },
  );
});
