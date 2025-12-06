"use client";

import { useMemo, useState } from "react";
import { CalculatorCard } from "./CalculatorCard";

export function DiscountCalculator() {
  const [price, setPrice] = useState<string>("240");
  const [discount, setDiscount] = useState<string>("15");

  const { finalPrice, saved } = useMemo(() => {
    const base = Number(price) || 0;
    const percent = Number(discount) || 0;
    const clamped = Math.min(Math.max(percent, 0), 100);
    const savedAmount = (base * clamped) / 100;
    return {
      finalPrice: Math.max(base - savedAmount, 0),
      saved: savedAmount
    };
  }, [price, discount]);

  return (
    <CalculatorCard
      title="חישוב הנחה בקנייה"
      description="גלו כמה תשלמו אחרי ההנחה וכמה כסף נשאר אצלכם בכיס."
    >
      <label>
        מחיר לפני הנחה
        <input
          type="number"
          inputMode="decimal"
          value={price}
          min="0"
          onChange={(event) => setPrice(event.target.value)}
          placeholder="לדוגמה 240"
        />
      </label>
      <label>
        אחוז הנחה
        <input
          type="number"
          inputMode="decimal"
          value={discount}
          min="0"
          max="100"
          onChange={(event) => setDiscount(event.target.value)}
          placeholder="לדוגמה 15"
        />
      </label>
      <div className="result">
        <span>תשלמו</span>
        <span>{finalPrice.toLocaleString("he-IL", { style: "currency", currency: "ILS" })}</span>
      </div>
      <div className="result" style={{ backgroundColor: "#fef3c7" }}>
        <span>חיסכון</span>
        <span>{saved.toLocaleString("he-IL", { style: "currency", currency: "ILS" })}</span>
      </div>
    </CalculatorCard>
  );
}

export function TipCalculator() {
  const [bill, setBill] = useState<string>("180");
  const [tip, setTip] = useState<string>("12");
  const [people, setPeople] = useState<string>("3");

  const { totalTip, perPerson } = useMemo(() => {
    const billAmount = Number(bill) || 0;
    const tipPercent = Number(tip) || 0;
    const friends = Math.max(Number(people) || 1, 1);
    const tipAmount = (billAmount * tipPercent) / 100;
    return {
      totalTip: tipAmount,
      perPerson: (billAmount + tipAmount) / friends
    };
  }, [bill, tip, people]);

  return (
    <CalculatorCard
      title="חלוקת טיפ במסעדה"
      description="קבעו טיפ הוגן וראו כמה כל אחד משלם בסוף הארוחה."
    >
      <label>
        סכום החשבון
        <input
          type="number"
          inputMode="decimal"
          value={bill}
          min="0"
          onChange={(event) => setBill(event.target.value)}
          placeholder="לדוגמה 180"
        />
      </label>
      <label>
        אחוז טיפ
        <input
          type="number"
          inputMode="decimal"
          value={tip}
          min="0"
          onChange={(event) => setTip(event.target.value)}
          placeholder="לדוגמה 12"
        />
      </label>
      <label>
        מספר סועדים
        <input
          type="number"
          inputMode="numeric"
          value={people}
          min="1"
          onChange={(event) => setPeople(event.target.value)}
          placeholder="לדוגמה 3"
        />
      </label>
      <div className="result">
        <span>סכום טיפ כולל</span>
        <span>{totalTip.toLocaleString("he-IL", { style: "currency", currency: "ILS" })}</span>
      </div>
      <div className="result" style={{ backgroundColor: "#dcfce7" }}>
        <span>עלות לכל סועד</span>
        <span>{perPerson.toLocaleString("he-IL", { style: "currency", currency: "ILS" })}</span>
      </div>
    </CalculatorCard>
  );
}

export function SavingGoalCalculator() {
  const [goal, setGoal] = useState<string>("10000");
  const [monthly, setMonthly] = useState<string>("750");

  const progress = useMemo(() => {
    const goalAmount = Math.max(Number(goal) || 0, 1);
    const monthlyAmount = Math.max(Number(monthly) || 0, 0);
    const percentage = Math.min((monthlyAmount / goalAmount) * 100, 100);
    const monthsToGoal = monthlyAmount === 0 ? Infinity : Math.ceil(goalAmount / monthlyAmount);
    return {
      percentage,
      monthsToGoal
    };
  }, [goal, monthly]);

  return (
    <CalculatorCard
      title="קצב התקדמות לחיסכון"
      description="בדקו כמה אחוז מהיעד אתם משיגים בכל חודש וכמה זמן זה ייקח."
    >
      <label>
        יעד סופי (₪)
        <input
          type="number"
          inputMode="decimal"
          value={goal}
          min="0"
          onChange={(event) => setGoal(event.target.value)}
          placeholder="לדוגמה 10000"
        />
      </label>
      <label>
        חיסכון חודשי (₪)
        <input
          type="number"
          inputMode="decimal"
          value={monthly}
          min="0"
          onChange={(event) => setMonthly(event.target.value)}
          placeholder="לדוגמה 750"
        />
      </label>
      <div className="result">
        <span>אחוז מהיעד בכל חודש</span>
        <span>{progress.percentage.toFixed(1)}%</span>
      </div>
      <div className="result" style={{ backgroundColor: "#fee2e2" }}>
        <span>חודשים עד יעד</span>
        <span>
          {progress.monthsToGoal === Infinity
            ? "הגדילו את החיסכון החודשי"
            : progress.monthsToGoal === 1
            ? "כמעט שם!"
            : `${progress.monthsToGoal} חודשים`}
        </span>
      </div>
    </CalculatorCard>
  );
}

export function InterestBreakdownCalculator() {
  const [principal, setPrincipal] = useState<string>("5000");
  const [rate, setRate] = useState<string>("4.2");
  const [months, setMonths] = useState<string>("8");

  const { totalInterest, totalAmount, monthlyInterest } = useMemo(() => {
    const base = Number(principal) || 0;
    const interestRate = Number(rate) || 0;
    const duration = Math.max(Number(months) || 0, 0);
    const monthlyRate = interestRate / 12 / 100;
    const interest = base * monthlyRate * duration;
    return {
      totalInterest: interest,
      totalAmount: base + interest,
      monthlyInterest: monthlyRate * base
    };
  }, [principal, rate, months]);

  return (
    <CalculatorCard
      title="ריבית מצטברת"
      description="הבינו כמה ריבית תשלמו על הלוואה קצרה וכמה זה בכל חודש."
    >
      <label>
        סכום ההלוואה (₪)
        <input
          type="number"
          inputMode="decimal"
          value={principal}
          min="0"
          onChange={(event) => setPrincipal(event.target.value)}
          placeholder="לדוגמה 5000"
        />
      </label>
      <label>
        אחוז ריבית שנתי
        <input
          type="number"
          inputMode="decimal"
          value={rate}
          min="0"
          onChange={(event) => setRate(event.target.value)}
          placeholder="לדוגמה 4.2"
        />
      </label>
      <label>
        מספר חודשים
        <input
          type="number"
          inputMode="numeric"
          value={months}
          min="0"
          onChange={(event) => setMonths(event.target.value)}
          placeholder="לדוגמה 8"
        />
      </label>
      <div className="result">
        <span>ריבית חודשית ממוצעת</span>
        <span>{monthlyInterest.toLocaleString("he-IL", { style: "currency", currency: "ILS" })}</span>
      </div>
      <div className="result" style={{ backgroundColor: "#ede9fe" }}>
        <span>ריבית מצטברת</span>
        <span>{totalInterest.toLocaleString("he-IL", { style: "currency", currency: "ILS" })}</span>
      </div>
      <div className="result">
        <span>עלות כוללת</span>
        <span>{totalAmount.toLocaleString("he-IL", { style: "currency", currency: "ILS" })}</span>
      </div>
    </CalculatorCard>
  );
}
