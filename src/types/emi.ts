export type TenureUnit = 'years' | 'months'


export interface LoanFormValues {
  amount: string
  rate: string
  tenure: string
  tenureUnit: TenureUnit
}


export type LoanField = Exclude<keyof LoanFormValues, 'tenureUnit'>

// -------validation error types-------
export type LoanErrors = Partial<Record<LoanField, string>>

export interface NumberRange {
  min: number
  max: number
}

export interface LoanLimits {
  amount: NumberRange
  rate: NumberRange
  tenure: {
    min: number
    max: Record<TenureUnit, number>
  }
}

// -------validation rules types-------
export interface NumberRule extends NumberRange {
  name: string
  label: string
  format: (value: number) => string
  whole?: boolean
}

export interface EmiInput {
  principal: number
  annualRate: number
  months: number
}

export interface EmiResult {
  principal: number
  emi: number
  totalPayment: number
  totalInterest: number
  principalShare: number
  interestShare: number
}

export interface UseEmiCalculatorResult {
  values: LoanFormValues
  errors: LoanErrors
  result: EmiResult | null
  limits: LoanLimits
  updateField: (field: LoanField, value: string) => void
  changeTenureUnit: (unit: TenureUnit) => void
}
