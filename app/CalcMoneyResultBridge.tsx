import { formatCurrency } from "@/lib/salary-data";
import {
  CALCMONEY_PDF_LIBRARY_HUB_URL,
  CALCMONEY_RESULT_BRIDGE_COPY,
  CALCMONEY_SALARY_TO_HOURLY_URL,
} from "@/lib/calcmoney-links";

export default function CalcMoneyResultBridge({ salary }: { salary: number }) {
  return (
    <aside
      className="mt-6 p-4 rounded-xl"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid var(--border-accent)",
      }}
      aria-label="CalcMoney next steps"
    >
      <p className="text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
        {CALCMONEY_RESULT_BRIDGE_COPY.heading}
      </p>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
        {CALCMONEY_RESULT_BRIDGE_COPY.body}
      </p>
      <div className="space-y-3">
        <a
          href={CALCMONEY_SALARY_TO_HOURLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-orbital block w-full text-center py-3"
          style={{ textDecoration: "none" }}
        >
          {CALCMONEY_RESULT_BRIDGE_COPY.hourlyCta}: {formatCurrency(salary)}
        </a>
        <a
          href={CALCMONEY_PDF_LIBRARY_HUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center text-sm py-2"
          style={{ color: "var(--color-accent)", textDecoration: "none" }}
        >
          {CALCMONEY_RESULT_BRIDGE_COPY.pdfCta}
        </a>
      </div>
    </aside>
  );
}
