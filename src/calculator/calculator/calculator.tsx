import calcCSS from "./calculator.module.css";
import { useState, type ChangeEvent, type FormEvent } from "react";

type ResultState = {
  type: "Profit" | "Loss" | "No Profit No Loss";
  amount: number;
  percentage: number;
} | null;

export const Calculator = () => {
  const [costPrice, setCostPrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [result, setResult] = useState<ResultState>(null);

  const calculateProfitLoss = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cost = Number(costPrice);
    const selling = Number(sellingPrice);

    if (Number.isNaN(cost) || Number.isNaN(selling)) {
      setResult(null);
      return;
    }

    if (selling > cost) {
      const amount = selling - cost;
      setResult({
        type: "Profit",
        amount,
        percentage: (amount / cost) * 100,
      });
    } else if (cost > selling) {
      const amount = cost - selling;
      setResult({
        type: "Loss",
        amount,
        percentage: (amount / cost) * 100,
      });
    } else {
      setResult({
        type: "No Profit No Loss",
        amount: 0,
        percentage: 0,
      });
    }
  };

  return (
    <div className={calcCSS.parent}>
      <div className={calcCSS.card}>
        <h1>Profit & Loss Calculator</h1>
        <form className={calcCSS.form} onSubmit={calculateProfitLoss}>
          <label className={calcCSS.field} htmlFor="cost-price">
            <span>Cost Price</span>
            <input
              id="cost-price"
              name="costPrice"
              type="number"
              step="0.01"
              value={costPrice}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setCostPrice(event.target.value)
              }
              placeholder="Enter cost price"
            />
          </label>

          <label className={calcCSS.field} htmlFor="selling-price">
            <span>Selling Price</span>
            <input
              id="selling-price"
              name="sellingPrice"
              type="number"
              step="0.01"
              value={sellingPrice}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setSellingPrice(event.target.value)
              }
              placeholder="Enter selling price"
            />
          </label>

          <button type="submit">Calculate</button>
        </form>

        {result && (
          <div className={calcCSS.resultBox} role="status">
            <h2>{result.type}</h2>
            <p>
              {result.type === "No Profit No Loss"
                ? "There is no profit or loss."
                : `${result.type}: ${result.amount.toFixed(2)}`}
            </p>
            <p>Percentage: {result.percentage.toFixed(2)}%</p>
          </div>
        )}
      </div>
    </div>
  );
};
