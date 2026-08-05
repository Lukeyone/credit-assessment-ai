import { describe, expect, it } from "vitest";
import {
  ApplicantInputs,
  DocumentCategory,
  SelectedDocument,
  calculateAssessment,
  formatBytes,
  inferCategory,
} from "./assessment";

function document(category: DocumentCategory, index = 0): SelectedDocument {
  return {
    id: `${category}-${index}`,
    name: `${category}-${index}.pdf`,
    size: 1024,
    type: "application/pdf",
    category,
  };
}

const completeDocuments: SelectedDocument[] = [
  document("bank-statements"),
  document("income-evidence"),
  document("identification"),
  document("liabilities"),
  document("other"),
];

describe("inferCategory", () => {
  it.each([
    ["bank-statement-july.pdf", "bank-statements"],
    ["salary-payslip.pdf", "income-evidence"],
    ["passport.png", "identification"],
    ["credit-card-debt.csv", "liabilities"],
    ["supporting-note.pdf", "other"],
  ] as const)("maps %s to %s", (filename, expected) => {
    expect(inferCategory(filename)).toBe(expected);
  });
});

describe("formatBytes", () => {
  it("formats zero and common binary units", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(1024)).toBe("1.0 KB");
    expect(formatBytes(10 * 1024)).toBe("10 KB");
    expect(formatBytes(1024 * 1024)).toBe("1.0 MB");
  });
});

describe("calculateAssessment", () => {
  it("returns a low-risk review package for a strong synthetic case", () => {
    const inputs: ApplicantInputs = {
      annualIncome: 150_000,
      requestedAmount: 250_000,
      existingDebt: 5_000,
      monthlyLivingExpenses: 2_500,
      loanTermYears: 30,
    };

    const result = calculateAssessment(inputs, completeDocuments);

    expect(result.riskScore).toBe(8);
    expect(result.recommendation).toBe("Proceed to review");
    expect(result.recommendationTone).toBe("positive");
    expect(result.completeness).toBe(100);
    expect(result.strengths).toContain(
      "The selected documents cover most core evidence categories.",
    );
  });

  it("requires additional information when financial pressure and missing evidence combine", () => {
    const inputs: ApplicantInputs = {
      annualIncome: 100_000,
      requestedAmount: 350_000,
      existingDebt: 30_000,
      monthlyLivingExpenses: 3_000,
      loanTermYears: 30,
    };

    const result = calculateAssessment(inputs, []);

    expect(result.riskScore).toBe(63);
    expect(result.recommendation).toBe("Additional information required");
    expect(result.completeness).toBe(0);
    expect(result.indicators).toContain("Core supporting-document categories are missing.");
    expect(result.indicators).toContain("Bank statements have not been selected.");
    expect(result.indicators).toContain("Income evidence has not been selected.");
    expect(result.indicators).toContain("Identification evidence has not been selected.");
  });

  it("caps the risk score and preserves human-review guidance for a severe synthetic case", () => {
    const inputs: ApplicantInputs = {
      annualIncome: 60_000,
      requestedAmount: 350_000,
      existingDebt: 50_000,
      monthlyLivingExpenses: 3_000,
      loanTermYears: 30,
    };

    const result = calculateAssessment(inputs, completeDocuments);

    expect(result.riskScore).toBe(96);
    expect(result.recommendation).toBe("Additional information required");
    expect(result.recommendationTone).toBe("warning");
    expect(result.indicators).toContain("Existing debt is high relative to annual income.");
    expect(result.indicators).toContain(
      "Estimated monthly commitments consume most available income.",
    );
    expect(result.indicators).toContain(
      "The requested amount exceeds five times annual income.",
    );
  });

  it("counts evidence categories once even when several files share a category", () => {
    const inputs: ApplicantInputs = {
      annualIncome: 150_000,
      requestedAmount: 250_000,
      existingDebt: 5_000,
      monthlyLivingExpenses: 2_500,
      loanTermYears: 30,
    };

    const result = calculateAssessment(inputs, [
      document("bank-statements", 1),
      document("bank-statements", 2),
      document("bank-statements", 3),
    ]);

    expect(result.completeness).toBe(25);
  });

  it("handles a zero requested amount without producing a non-finite repayment", () => {
    const inputs: ApplicantInputs = {
      annualIncome: 100_000,
      requestedAmount: 0,
      existingDebt: 0,
      monthlyLivingExpenses: 2_000,
      loanTermYears: 30,
    };

    const result = calculateAssessment(inputs, completeDocuments);

    expect(result.estimatedMonthlyRepayment).toBe(0);
    expect(Number.isFinite(result.monthlyCommitmentRatio)).toBe(true);
  });
});
