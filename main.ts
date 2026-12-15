import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `A whole loan schedule from one cell (Excel 365)
Inputs: B1 loan, B2 annual rate, B3 months. Paste in D1; it spills the full schedule:
=LET(r,$B$2/12,n,$B$3,p,ABS(PMT(r,n,$B$1)),k,SEQUENCE(n),prev,IF(r=0,$B$1-p*(k-1),$B$1*(1+r)^(k-1)-p*((1+r)^(k-1)-1)/r),VSTACK({"Month","Payment","Interest","Principal","Balance"},HSTACK(k,ROUND(p+0*k,2),ROUND(prev*r,2),ROUND(p-prev*r,2),ROUND(prev-(p-prev*r),2))))
When to use: comparing loans or checking a bank schedule - set B3 to 360 and the whole 30-year table appears at once, instead of an hour building and dragging row formulas.
Example: B1=12000, B2=12%, B3=3
Month | Payment | Interest | Principal | Balance
1 | 4080.27 | 120.00 | 3960.27 | 8039.73
2 | 4080.27 | 80.40 | 3999.87 | 4039.87
3 | 4080.27 | 40.40 | 4039.87 | 0.00
Error checklist:
- B2 as 12%, not 12 (12 means 1200%).
- #SPILL! = clear the cells below/right of D1.
- B3 whole months; B1/B2 numbers, not text.
- Fees/taxes excluded; payments are end-of-month.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
