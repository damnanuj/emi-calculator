import { useEmiCalculator } from '../hooks/useEmiCalculator'
import type { TenureUnit } from '../types/emi'
import InputField from './InputField'
import LoanSummary from './LoanSummary'

function EmiCalculator() {
  const { values, errors, result, limits, updateField, changeTenureUnit } = useEmiCalculator()

  return (
    <div className="grid gap-5 md:grid-cols-2 md:items-start">
      <form
        className="space-y-6 rounded-3xl bg-white p-5 shadow-sm sm:p-7"
        onSubmit={(event) => event.preventDefault()}
      >
        <InputField
          label="Loan Amount (₹)"
          name="amount"
          value={values.amount}
          onChange={(value) => updateField('amount', value)}
          error={errors.amount}
        />

        <div>
          <InputField
            label="Loan Tenure"
            name="tenure"
            value={values.tenure}
            onChange={(value) => updateField('tenure', value)}
            error={errors.tenure}
            unit={
              <select
                aria-label="Tenure unit"
                value={values.tenureUnit}
                onChange={(event) => changeTenureUnit(event.target.value as TenureUnit)}
                className="cursor-pointer bg-transparent text-sm font-medium outline-none"
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            }
          />
          <input
            type="range"
            aria-label="Loan tenure"
            min={limits.tenure.min}
            max={limits.tenure.max[values.tenureUnit]}
            value={Number(values.tenure) || limits.tenure.min}
            onChange={(event) => updateField('tenure', event.target.value)}
            className="mt-3 w-full cursor-pointer accent-indigo-600"
          />
        </div>

        <div>
          <InputField
            label="Interest Rate (per year)"
            name="rate"
            unit="%"
            value={values.rate}
            onChange={(value) => updateField('rate', value)}
            error={errors.rate}
          />
          <input
            type="range"
            aria-label="Interest rate"
            min={limits.rate.min}
            max={limits.rate.max}
            step={0.1}
            value={Number(values.rate) || limits.rate.min}
            onChange={(event) => updateField('rate', event.target.value)}
            className="mt-3 w-full cursor-pointer accent-indigo-600"
          />
        </div>
      </form>

      <LoanSummary result={result} />
    </div>
  )
}

export default EmiCalculator
