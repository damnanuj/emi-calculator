import { useState } from 'react'
import { LIMITS, calculateEmi, convertTenure, toMonths, validateLoan } from '../utils/emi'

const INITIAL_VALUES = {
  amount: '500000',
  rate: '10.5',
  tenure: '5',
  tenureUnit: 'years',
}

export function useEmiCalculator() {
  const [values, setValues] = useState(INITIAL_VALUES)

  const errors = validateLoan(values)
  const isValid = Object.keys(errors).length === 0

  const result = isValid
    ? calculateEmi({
        principal: Number(values.amount),
        annualRate: Number(values.rate),
        months: toMonths(values.tenure, values.tenureUnit),
      })
    : null

  function updateField(field, value) {
    setValues((previous) => ({ ...previous, [field]: value }))
  }

  function changeTenureUnit(unit) {
    setValues((previous) => ({
      ...previous,
      tenureUnit: unit,
      tenure: convertTenure(previous.tenure, previous.tenureUnit, unit),
    }))
  }

  return { values, errors, result, limits: LIMITS, updateField, changeTenureUnit }
}
