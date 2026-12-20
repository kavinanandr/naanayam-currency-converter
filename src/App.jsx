import { useEffect, useState } from "react";
import InputBox from "./components/InputBox";

function App() {
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmout] = useState(0);
  const [sourceCurrency, setSourceCurrency] = useState("eur");
  const [destinationCurrency, setDestinationCurrency] = useState("inr");
  const [currencyOptions, setCurrencyOptions] = useState([]);

  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json`,
    )
      .then((res) => res.json())
      .then((res) => {
        setCurrencyOptions(Object.keys(res));
      });
  }, []);

  console.log(currencyOptions);

  return (
    <>
      <InputBox
        label={"From"}
        isInputDisabled={false}
        amount={amount}
        onAmountChange={(amount) => setAmount(amount)}
        selectedCurrency={sourceCurrency}
        currencyOptions={currencyOptions}
        onCurrencyChange={(sourceCurrency) => setSourceCurrency(sourceCurrency)}
      />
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
    </>
  );
}

export default App;
