import type { LoanSummaryProps } from '../types/components'
import { formatCurrency } from '../utils/emi'

const COLORS = {
  principal: '#4338ca',
  interest: '#f0568c',
}

function LoanSummary({ result }: LoanSummaryProps) {
  if (!result) {
    return (
      <section aria-live="polite" className="rounded-3xl bg-white p-5 shadow-sm sm:p-7">
        <p className="py-10 text-center text-sm text-slate-500">
          Enter valid loan details to see your EMI.
        </p>
      </section>
    )
  }

  const totals = [
    { label: 'Total Interest', value: result.totalInterest },
    { label: 'Total Payable', value: result.totalPayment },
  ]

  const parts = [
    { label: 'Principal', value: result.principal, share: result.principalShare, color: COLORS.principal },
    { label: 'Interest', value: result.totalInterest, share: result.interestShare, color: COLORS.interest },
  ]

  return (
    <section aria-live="polite" className="rounded-3xl bg-white p-5 shadow-sm sm:p-7">
      <p className="text-sm text-slate-500">Monthly EMI</p>
      <p className="mt-1 text-3xl font-extrabold tracking-tight text-indigo-600 sm:text-4xl">
        {formatCurrency(result.emi)}
      </p>

      <dl className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4 sm:p-5">
        {totals.map((total) => (
          <div key={total.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <dt className="whitespace-nowrap text-sm text-slate-600">{total.label}</dt>
            <dd className="ml-auto text-base font-bold text-slate-900 sm:text-lg">
              {formatCurrency(total.value)}
            </dd>
          </div>
        ))}
      </dl>

      <div aria-hidden="true" className="mt-6 flex h-2 gap-0.5">
        {parts
          .filter((part) => part.value > 0)
          .map((part) => (
            <div
              key={part.label}
              className="basis-0 rounded-full"
              style={{ flexGrow: part.value, backgroundColor: part.color }}
            />
          ))}
      </div>

      <ul className="mt-4 space-y-2 text-sm">
        {parts.map((part) => (
          <li key={part.label} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: part.color }}
            />
            <span className="text-slate-600">{part.label}</span>
            <span className="ml-auto font-bold text-slate-900">{formatCurrency(part.value, 0)}</span>
            <span className="w-10 text-right tabular-nums text-slate-500">{part.share}%</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default LoanSummary
