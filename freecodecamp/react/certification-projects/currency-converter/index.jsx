const { useState, useMemo } = React;

const exchangeRates = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.7
};
  

export function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [options, setOptions] = useState('USD');
  const [target, setTarget] = useState('EUR')
  
  const convertedAmount = useMemo(() => {
    const amountInOptions = amount / exchangeRates[options]
    return {
      USD: amountInOptions * exchangeRates.USD,
      EUR: amountInOptions * exchangeRates.EUR,
      GBP: amountInOptions * exchangeRates.GBP,
      JPY: amountInOptions * exchangeRates.JPY
    };
  }, [amount, options]);

  return (
    <div className='converter'>
      <h1>Currency Converter</h1>
      <h2 className='subtitle'>{options} to {target} Conversion</h2>
      <div className='converter-form'>
        <div className='field'>
          <label htmlFor='amount'>Amount:  </label>  
          <input
            id='amount'
            type='number'
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>
        <div className='field'>
          <label>Start Currency:</label>
          <div className='select-wrapper'>
            <select value={options} onChange={(e) => setOptions(e.target.value)}>
              <option value='USD'>USD</option>
              <option value='EUR'>EUR</option>
              <option value='GBP'>GBP</option>
              <option value='JPY'>JPY</option>
            </select>
          </div>
        </div>
        <div className='field'>
          <label>Target Currency:</label>
          <div className='select-wrapper'>
            <select value={target} onChange={(e) => setTarget(e.target.value)}>
              <option value='USD'>USD</option>
              <option value='EUR'>EUR</option>
              <option value='GBP'>GBP</option>
              <option value='JPY'>JPY</option>
            </select>
          </div>
        </div>
      </div>
      <section className='result'>
        <h2>Converted Amount</h2>
        <p className='result-amount'>{convertedAmount[target].toFixed(2)} {target}</p>
      </section>
    </div>
  )
}
