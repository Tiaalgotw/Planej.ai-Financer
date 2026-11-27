import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './component/shared/layout/rootlayout'
import { SimulationFormPage } from './pages/simulationFormPage'
import { ResultPage } from './pages/result'
import { HistoricPage } from './pages/historic'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <SimulationFormPage />,
      },
      {
        path: '/result',
        element: <ResultPage />,
      },
      {
        path: '/historic',
        element: <HistoricPage />,
      },
    ],
  },
])
