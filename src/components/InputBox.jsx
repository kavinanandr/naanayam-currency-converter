import React, { useId } from "react";

function InputBox({
  label,
  isInputDisabled,
  amount,
  onAmountChange,
  selectedCurrency,
  currencyOptions = [],
  onCurrencyChange,
}) {
  const id = useId();

  return (
    <div className="flex justify-around bg-white">
      <div className="flex flex-col">
        <label htmlFor={id} className="opacity-50">
          {label}
        </label>
        <input
          type="number"
          name={label}
          id={id}
          onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
          disabled={isInputDisabled}
          placeholder="Amount"
          value={amount}
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="currency-type" className="opacity-50">
          Currency Type
        </label>
        <select
          htmlFor="currency-type"
          value={selectedCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currencyOptions.map((currency) => (
            <option key={currency}>{currency}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
