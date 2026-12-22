// Outbound CalcMoney destinations for the salaryfact result bridge.
// Paid PDF checkout stays on calcmoney.io. This site does not host A1 or A2.

export const CALCMONEY_SALARY_TO_HOURLY_URL =
  "https://calcmoney.io/calculators/salary-to-hourly";

// CalcMoney does not publish a standalone /library, /reports, or /pdfs path.
// Wave 1 paid PDFs are sold on calculator hubs. The net worth hub is the
// checkout page for the Net Worth Balance Sheet and Estate Inventory Pack.
export const CALCMONEY_PDF_LIBRARY_HUB_URL =
  "https://calcmoney.io/calculators/net-worth";

export const CALCMONEY_RESULT_BRIDGE_COPY = {
  heading: "After this percentile",
  body: "This rank uses BLS OEWS May 2025 wages. Convert the same annual figure to an hourly rate on CalcMoney, including hours worked and paid time off. Paid PDF reports are sold on CalcMoney calculator hubs. Checkout stays on calcmoney.io.",
  hourlyCta: "Convert this salary to an hourly rate",
  pdfCta: "Open CalcMoney paid PDF reports",
} as const;
