import { describe, expect, test } from "vitest";

import { firstModel } from "./restraints";

describe("firstModel", () => {
  test("keeps only the first model of an ensemble", () => {
    const ensemble = `\
MODEL        1
ATOM      1  N   MET B   1      -9.000   5.000  -3.000  1.00  0.00           N
ENDMDL
MODEL        2
ATOM      1  N   MET B   1      -8.000   6.000  -2.000  1.00  0.00           N
ENDMDL
END
`;
    expect(firstModel(ensemble)).toEqual(`\
MODEL        1
ATOM      1  N   MET B   1      -9.000   5.000  -3.000  1.00  0.00           N
ENDMDL
END
`);
  });
});
