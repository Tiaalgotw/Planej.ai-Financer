import { Simulation } from './hero'
import { SimulationForm } from './form'
export function SimulationFormPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <Simulation />
      <SimulationForm />
    </main>
  )
}