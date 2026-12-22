import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'
import { FinanceProvider } from './context/FinanceContext'
import { PlansProvider } from './context/PlansContext'
import { SettingsProvider } from './context/SettingsContext'

function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <AuthProvider>
          <FinanceProvider>
            <PlansProvider>
              <AppRoutes />
            </PlansProvider>
          </FinanceProvider>
        </AuthProvider>
      </SettingsProvider>
    </BrowserRouter>
  )
}

export default App
