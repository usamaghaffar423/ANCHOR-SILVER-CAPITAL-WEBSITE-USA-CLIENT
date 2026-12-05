"use client";

import { useState } from "react";
import { trackHome } from "@/lib/home-track";
import { revealHeroForm } from "./HomeClient";

const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function ScenarioCalculator() {
  const [balance, setBalance] = useState("");
  const [percentage, setPercentage] = useState("");
  const [touched, setTouched] = useState(false);

  const b = Number.parseFloat(balance);
  const p = Number.parseFloat(percentage);
  const valid =
    touched &&
    balance.trim() !== "" &&
    percentage.trim() !== "" &&
    Number.isFinite(b) &&
    Number.isFinite(p) &&
    b >= 0 &&
    p >= 0 &&
    p <= 100;

  const amount = valid ? b * (p / 100) : null;
  const remainder = valid ? b - (amount ?? 0) : null;
  const invalidRange =
    touched &&
    (balance.trim() !== "" || percentage.trim() !== "") &&
    !(
      Number.isFinite(b) &&
      Number.isFinite(p) &&
      b >= 0 &&
      p >= 0 &&
      p <= 100
    );

  function onBalance(e: React.ChangeEvent<HTMLInputElement>) {
    setBalance(e.target.value);
    setTouched(true);
  }
  function onPercentage(e: React.ChangeEvent<HTMLInputElement>) {
    setPercentage(e.target.value);
    setTouched(true);
  }
  function onCta() {
    trackHome("cta_click", { location: "calculator" });
    revealHeroForm();
    window.setTimeout(() => {
      document.getElementById("get")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  return (
    <section className="hp-sec hp-light hp-calc" aria-label="Scenario calculator">
      <div className="hp-wrap hp-narrow">
        <h2 className="hp-h2">Scenario calculator</h2>
        <p className="hp-calc-p">
          Enter your own account balance and any hypothetical percentage to see the arithmetic.
          It is not a recommendation and nothing here is sent to us or stored.
        </p>
        <form className="hp-calc-form" onSubmit={(e) => e.preventDefault()}>
          <div className="hp-calc-row">
            <div className="hp-calc-field">
              <label htmlFor="hp-calc-balance">Account balance (USD)</label>
              <input
                id="hp-calc-balance"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={balance}
                onChange={onBalance}
                placeholder="e.g. 100000"
                aria-describedby="hp-calc-balance-hint"
              />
              <p id="hp-calc-balance-hint" className="hp-calc-hint">
                Your 401(k), IRA, 403(b), or similar balance
              </p>
            </div>
            <div className="hp-calc-field">
              <label htmlFor="hp-calc-percentage">Hypothetical percentage (%)</label>
              <input
                id="hp-calc-percentage"
                type="number"
                min="0"
                max="100"
                step="any"
                value={percentage}
                onChange={onPercentage}
                placeholder="e.g. 10"
                aria-describedby="hp-calc-percentage-hint"
              />
              <p id="hp-calc-percentage-hint" className="hp-calc-hint">
                Any percentage you want to test — not a recommendation
              </p>
            </div>
          </div>
          {invalidRange && (
            <p className="hp-calc-err" role="alert">
              Enter a balance of zero or more and a percentage between 0 and 100.
            </p>
          )}
        </form>
        {valid && (
          <div className="hp-calc-result" aria-live="polite">
            <div className="hp-calc-result-row">
              <span>{percentage}% of {money(b)}</span>
              <b>{money(amount ?? 0)}</b>
            </div>
            <div className="hp-calc-result-row">
              <span>Balance remainder</span>
              <b>{money(remainder ?? 0)}</b>
            </div>
          </div>
        )}
        <p className="hp-calc-caveat">
          This result is simple arithmetic only — your balance multiplied by the percentage you
          entered. It is not a recommendation, a funding requirement, a fee quote, a tax
          calculation, or a projection of future value. Anchor Silver Capital does not recommend
          any percentage or allocation. Precious metals are volatile, pay no interest or
          dividends, and can lose value. Confirm your situation with a qualified tax or financial
          professional before moving retirement money. Nothing you enter here is sent to us or
          stored.
        </p>
        <button className="hp-btn hp-calc-cta" onClick={onCta}>
          Get the free handbook <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
