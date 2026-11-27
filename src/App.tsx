import { RouterProvider } from "react-router-dom"
import { router } from "./router"
import { ThemeProvider } from "./context/theme/themeProvider"
import { LanguageProvider } from "./languages/languageProvider"

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </LanguageProvider>
  )
}

export default App