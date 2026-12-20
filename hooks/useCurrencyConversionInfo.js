import { useEffect, useState } from "react";

function useCurrencyConversionInfo(currency) {
  const [currencyConversionData, setCurrencyConversionData] = useState({});

  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`,
    )
      .then((res) => res.json())
      .then((res) => {
        setCurrencyConversionData(res[currency]);
      });
  }, [currency]);

  return currencyConversionData;
}

export default useCurrencyConversionInfo;
