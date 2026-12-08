import type { ReactNode } from 'react'
import type { EmiResult } from './emi'

export interface InputFieldProps {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  unit?: ReactNode
  error?: string
}

export interface LoanSummaryProps {
  result: EmiResult | null
}
