import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Company: Pico Pantry — sells 15-minute soup kits by subscription.
Job: Turn this receipt into a clean table a customer can check: 2 tomato soup 6.00, 1 sourdough 3.50, delivery 2.00, discount -1.50.
Work, first pass:
Item | Qty | Price
Tomato soup | 2 | 6.00
Sourdough | 1 | 3.50
Delivery | | 2.00
Discount | | -1.50
Total | | 10.00
Score: 68/100. Shift Lead: 'Total is right, but qty blanks look like errors. Mark non-items, and show the maths.'
Work, revised:
Item | Qty | Amount
Tomato soup | 2 | $6.00
Sourdough roll | 1 | $3.50
Subtotal | — | $9.50
Delivery | — | $2.00
Welcome discount | — | -$1.50
Total to pay | | $10.00
Score: 91/100. Shift Lead: 'Hired. Every row earns its place; a stranger can audit it in ten seconds.'`;

// Count Unicode characters rather than UTF-16 code units.
const characterCount = [...entry].length;
if (characterCount === 0 || characterCount > 1000) {
  throw new Error("Entry must contain 1 to 1000 characters.");
}
if (characterCount !== 731) {
  throw new Error("The supplied entry must remain exactly 731 characters.");
}
if (/(?:[a-z][a-z0-9+.-]*:\/\/|www\.)\S+/i.test(entry)) {
  throw new Error("Entry must not contain a URL.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
