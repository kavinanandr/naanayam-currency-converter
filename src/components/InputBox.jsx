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
    <div className="mb-3 flex rounded-xl bg-white p-4">
      <div className="flex w-full min-w-0 flex-col">
        <label htmlFor={id} className="pb-4 opacity-50">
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
          className="p-1"
        />
      </div>
      <div className="flex grow flex-col whitespace-nowrap">
        <label htmlFor="currency-type" className="pb-4 opacity-50">
          Currency Type
        </label>
        <select
          htmlFor="currency-type"
          value={selectedCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          className="rounded-l bg-gray-100 p-1 outline-0 hover:cursor-pointer"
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
