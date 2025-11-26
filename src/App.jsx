import React, { useState } from "react";
import { postCalculate } from "./services/api";
import ContributionSection from "./components/ContributionSection";
import CurrentSavingsSection from "./components/CurrentSavingsSection";
import PensionSection from "./components/PensionSection";
import SocialSecuritySection from "./components/SocialSecuritySection";
import Section from "./components/Section";

export default function App() {
  // Core fields
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [income, setIncome] = useState(90000);
  const [expenses, setExpenses] = useState(50000);
  const [returnRate, setReturnRate] = useState(0.05);
  const [inflationRate, setInflationRate] = useState(0.02);

  // Contributions (annual)
  const [contribAfterTax, setContribAfterTax] = useState(1000);
  const [contribTaxDeferred, setContribTaxDeferred] = useState(2500);
  const [contribTaxFree, setContribTaxFree] = useState(0);

  // Current savings buckets
  const [savAfterTax, setSavAfterTax] = useState(10000);
  const [savTaxDeferred, setSavTaxDeferred] = useState(500000);
  const [savTaxFree, setSavTaxFree] = useState(100000);

  // Pension
  const [pensionStart, setPensionStart] = useState("2035-01-01");
  const [pensionYearly, setPensionYearly] = useState(0);

  // Social Security
  const [ssStartAge, setSsStartAge] = useState(62);
  const [ssMonthly, setSsMonthly] = useState(1925);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const netWorth = (savAfterTax || 0) + (savTaxDeferred || 0) + (savTaxFree || 0);
  const debt = 0; // extend later with a DebtSection

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const payload = {
        currentAge,
        retirementAge,
        income,
        expenses,
        netWorth,
        debt,
        returnRate,
        inflationRate,
        // additional fields (future use)
        contribAfterTax,
        contribTaxDeferred,
        contribTaxFree,
        pensionStart,
        pensionYearly,
        ssStartAge,
        ssMonthly,
      };
      const data = await postCalculate(payload);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <div className="app-card">
        <header className="app-header">
          <div>
            <div className="app-title">
              RetireWise
              <span className="app-badge">Planner</span>
            </div>
            <p className="app-subtitle">
              Model your retirement plan with contributions, pensions, and Social Security all in one place.
            </p>
          </div>
          <div className="text-sm text-gray-600">
            <div>Net worth today</div>
            <div className="text-xl font-semibold">
              ${netWorth.toLocaleString()}
            </div>
          </div>
        </header>

        <div className="app-layout">
          <section className="app-form-panel">
            <form onSubmit={handleSubmit} className="space-y-4">
              <Section title="Core Assumptions">
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <div className="text-sm mb-1">Current age</div>
                    <input
                      className="w-full border rounded-lg px-3 py-2"
                      type="number"
                      value={currentAge}
                      onChange={(e) => setCurrentAge(Number(e.target.value))}
                    />
                  </label>
                  <label className="block">
                    <div className="text-sm mb-1">Target retirement age</div>
                    <input
                      className="w-full border rounded-lg px-3 py-2"
                      type="number"
                      value={retirementAge}
                      onChange={(e) =>
                        setRetirementAge(Number(e.target.value))
                      }
                    />
                  </label>
                  <label className="block">
                    <div className="text-sm mb-1">Current annual income ($)</div>
                    <input
                      className="w-full border rounded-lg px-3 py-2"
                      type="number"
                      step="0.01"
                      value={income}
                      onChange={(e) => setIncome(Number(e.target.value))}
                    />
                  </label>
                  <label className="block">
                    <div className="text-sm mb-1">Annual expenses ($)</div>
                    <input
                      className="w-full border rounded-lg px-3 py-2"
                      type="number"
                      step="0.01"
                      value={expenses}
                      onChange={(e) => setExpenses(Number(e.target.value))}
                    />
                  </label>
                  <label className="block">
                    <div className="text-sm mb-1">
                      Expected return rate (e.g. 0.05)
                    </div>
                    <input
                      className="w-full border rounded-lg px-3 py-2"
                      type="number"
                      step="0.0001"
                      value={returnRate}
                      onChange={(e) => setReturnRate(Number(e.target.value))}
                    />
                  </label>
                  <label className="block">
                    <div className="text-sm mb-1">
                      Inflation rate (e.g. 0.02)
                    </div>
                    <input
                      className="w-full border rounded-lg px-3 py-2"
                      type="number"
                      step="0.0001"
                      value={inflationRate}
                      onChange={(e) =>
                        setInflationRate(Number(e.target.value))
                      }
                    />
                  </label>
                </div>
              </Section>

              <ContributionSection
                afterTax={contribAfterTax}
                setAfterTax={setContribAfterTax}
                taxDeferred={contribTaxDeferred}
                setTaxDeferred={setContribTaxDeferred}
                taxFree={contribTaxFree}
                setTaxFree={setContribTaxFree}
              />

              <CurrentSavingsSection
                afterTax={savAfterTax}
                setAfterTax={setSavAfterTax}
                taxDeferred={savTaxDeferred}
                setTaxDeferred={setSavTaxDeferred}
                taxFree={savTaxFree}
                setTaxFree={setSavTaxFree}
              />

              <PensionSection
                payout={pensionYearly}
                setPayout={setPensionYearly}
                startDate={pensionStart}
                setStartDate={setPensionStart}
              />

              <SocialSecuritySection
                startingAge={ssStartAge}
                setStartingAge={setSsStartAge}
                monthlyBenefit={ssMonthly}
                setMonthlyBenefit={setSsMonthly}
              />

              <button
                type="submit"
                disabled={loading}
                className="mt-2 px-4 py-2 rounded-xl bg-blue-600 text-white"
              >
                {loading ? "Calculating…" : "Run retirement projection"}
              </button>

              {error && (
                <div className="mt-4 text-red-600">
                  <strong>Error:</strong> {error}
                </div>
              )}
            </form>
          </section>

          <aside className="app-summary-panel">
            <div className="app-summary-title">Retirement outlook</div>
            <div className="app-summary-main">
              <div>
                <div className="app-summary-main-number">
                  {result && result.retireAge !== null
                    ? result.retireAge
                    : retirementAge}
                </div>
                <div style={{ fontSize: 12, opacity: 0.8 }}>
                  Projected retirement age
                </div>
              </div>
              <div className="app-summary-tag">
                {result && result.retireAge !== null
                  ? "Based on your inputs"
                  : "Estimate based on target age"}
              </div>
            </div>

            <div className="app-summary-grid">
              <div>
                <div className="app-summary-item-label">Projected savings</div>
                <div className="app-summary-item-value">
                  {result && result.finalSavings
                    ? `$${Number(result.finalSavings).toLocaleString()}`
                    : "—"}
                </div>
              </div>
              <div>
                <div className="app-summary-item-label">Safe withdrawal (4%)</div>
                <div className="app-summary-item-value">
                  {result && result.safeWithdraw
                    ? `$${Number(result.safeWithdraw).toLocaleString()}/yr`
                    : "—"}
                </div>
              </div>
              <div>
                <div className="app-summary-item-label">Annual contributions</div>
                <div className="app-summary-item-value">
                  ${(
                    (contribAfterTax || 0) +
                    (contribTaxDeferred || 0) +
                    (contribTaxFree || 0)
                  ).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="app-summary-item-label">Current savings</div>
                <div className="app-summary-item-value">
                  ${netWorth.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="app-summary-footer">
              {result ? (
                result.retireAge !== null ? (
                  <>You&apos;re on track for a sustainable retirement assuming markets follow your return and inflation assumptions.</>
                ) : (
                  <>Your plan is not yet sustainable before age 100. Consider increasing savings, delaying retirement, or lowering expenses.</>
                )
              ) : (
                <>Adjust your assumptions on the left, then run a projection to see whether your plan is on track.</>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
