import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { LoginForm } from '@/components/login-form'
import { GenerarCertificados } from '@/pages/GenerarCertificados'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <main className="grid min-h-svh place-items-center p-4">
            <LoginForm />
          </main>
        } />
        <Route path="/generar-certificados" element={<GenerarCertificados />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
