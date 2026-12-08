import EmiCalculator from './components/EmiCalculator'

function App() {
  return (
    <main className="mx-auto max-w-md px-4 py-8 md:max-w-4xl md:py-14">
      <header className="mb-6 text-center md:mb-10">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          EMI Calculator
        </h1>
        <p className="mt-1.5 text-sm text-slate-500 md:text-base">
          Work out your monthly loan EMI and the total interest you will pay.
        </p>
      </header>
      <EmiCalculator />
    </main>
  )
}

export default App
