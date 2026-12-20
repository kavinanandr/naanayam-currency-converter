import { useEffect, useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyConversionInfo from "../hooks/useCurrencyConversionInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [sourceCurrency, setSourceCurrency] = useState("usd");
  const [destinationCurrency, setDestinationCurrency] = useState("inr");
  const [currencyOptions, setCurrencyOptions] = useState([]);
  const currencyConversionInfo = useCurrencyConversionInfo(sourceCurrency);

  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json`,
    )
      .then((res) => res.json())
      .then((res) => {
        setCurrencyOptions(Object.keys(res));
      });
  }, []);

  const swap = () => {
    setAmount(convertedAmount);
    setConvertedAmount(amount);
    setSourceCurrency(destinationCurrency);
    setDestinationCurrency(sourceCurrency);
  };

  return (
    <form
      className="m-4 max-w-11/12 text-lg md:m-5 md:max-w-fit"
      onSubmit={(e) => e.preventDefault()}
    >
      <InputBox
        label={"From"}
        isInputDisabled={false}
        amount={amount}
        onAmountChange={(amount) => setAmount(amount)}
        selectedCurrency={sourceCurrency}
        currencyOptions={currencyOptions}
        onCurrencyChange={(sourceCurrency) => setSourceCurrency(sourceCurrency)}
      />
      <button
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md border-2 border-white bg-blue-600 px-2 py-0.5 text-white hover:cursor-pointer hover:brightness-125"
        onClick={swap}
      >
        swap
      </button>
      <InputBox
        label={"To"}
        isInputDisabled={true}
        amount={convertedAmount}
        selectedCurrency={destinationCurrency}
        currencyOptions={currencyOptions}
        onCurrencyChange={(destinationCurrency) =>
          setDestinationCurrency(destinationCurrency)
        }
      />
      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 p-4 text-xl text-white hover:cursor-pointer hover:brightness-125"
        onClick={() =>
          setConvertedAmount(
            amount * currencyConversionInfo[destinationCurrency],
          )
        }
      >
        Convert {sourceCurrency.toUpperCase()} to{" "}
        {destinationCurrency.toUpperCase()}
      </button>
    </form>
  );
}

export default App;
