import { useEffect, useState } from "react";
import InputBox from "./components/InputBox";

function App() {
  const [amount, setAmount] = useState(0);
  const [selectedCurrency, setSelectedCurrency] = useState("eur");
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
    <InputBox
      label={"From"}
      isInputDisabled={false}
      amount={amount}
      onAmountChange={(amount) => setAmount(amount)}
      selectedCurrency={selectedCurrency}
      CurrencyOptions={currencyOptions}
      onCurrencyChange={(selectedCurrency) =>
        setSelectedCurrency(selectedCurrency)
      }
    />
  );
}

export default App;
