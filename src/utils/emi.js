export const LIMITS = {
  amount: { min: 1000, max: 100000000 },
  rate: { min: 0, max: 50 },
  tenure: { min: 1, max: { years: 30, months: 360 } },
}

export function formatCurrency(value, decimals = 2) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

function roundToPaise(value) {
  return Math.round(value * 100) / 100
}

export function calculateEmi({ principal, annualRate, months }) {
  const monthlyRate = annualRate / 12 / 100

  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1)

  const totalPayment = emi * months
  const totalInterest = Math.max(0, roundToPaise(totalPayment - principal))
  const principalShare = Math.round((principal / (principal + totalInterest)) * 100)

  return {
    principal,
    emi: roundToPaise(emi),
    totalPayment: roundToPaise(totalPayment),
    totalInterest,
    principalShare,
    interestShare: 100 - principalShare,
  }
}

export function toMonths(tenure, unit) {
  const value = Number(tenure)
  return unit === 'years' ? value * 12 : value
}

export function convertTenure(tenure, fromUnit, toUnit) {
  const value = Number(tenure)
  if (fromUnit === toUnit || tenure.trim() === '' || !Number.isFinite(value)) return tenure

  return toUnit === 'months' ? String(value * 12) : String(Math.max(1, Math.round(value / 12)))
}

function checkNumber(text, { name, label, min, max, format, whole = false }) {
  if (text.trim() === '') return `Enter the ${name}`

  const value = Number(text)
  if (!Number.isFinite(value)) return `Enter a valid ${name}`
  if (whole && !Number.isInteger(value)) return `${label} must be a whole number`
  if (value < min) return `${label} must be at least ${format(min)}`
  if (value > max) return `${label} can't be more than ${format(max)}`
  return null
}

export function validateLoan({ amount, rate, tenure, tenureUnit }) {
  const unitName = (count) => (count === 1 ? tenureUnit.slice(0, -1) : tenureUnit)

  const errors = {
    amount: checkNumber(amount, {
      name: 'loan amount',
      label: 'Amount',
      ...LIMITS.amount,
      format: (value) => formatCurrency(value, 0),
    }),
    rate: checkNumber(rate, {
      name: 'interest rate',
      label: 'Interest rate',
      ...LIMITS.rate,
      format: (value) => `${value}%`,
    }),
    tenure: checkNumber(tenure, {
      name: 'loan tenure',
      label: 'Tenure',
      min: LIMITS.tenure.min,
      max: LIMITS.tenure.max[tenureUnit],
      whole: true,
      format: (value) => `${value} ${unitName(value)}`,
    }),
  }

  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
}
