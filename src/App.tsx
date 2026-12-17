import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ValidarCertificadoPage from '@/pages/ValidarCertificadoPage';
import GenerarCertificadosPage from '@/pages/GenerarCertificadosPage';

function App() {
    return (
        <BrowserRouter>
            <Toaster />
            <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
                <Routes>
                    <Route path="/" element={<ValidarCertificadoPage />} />
                    <Route path="/validar-certificado" element={<ValidarCertificadoPage />} />
                    <Route path="/generar-certificados" element={<GenerarCertificadosPage />} />
                    <Route path="*" element={<Navigate to="/validar-certificado" replace />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;