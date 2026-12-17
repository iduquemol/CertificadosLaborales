import { useState, type FormEvent } from 'react'

import logo from '@/assets/inter-rapidisimo.png'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { ValidarCertificadoService } from '@/services/ValidarCertificadoService'

export default function ValidarCertificadoMaster() {
  const [status, setStatus] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const identification = form.elements.namedItem('identification')
    const email = form.elements.namedItem('email')

    if (identification instanceof HTMLInputElement && !identification.value.trim()) {
      identification.setCustomValidity('Ingrese su NIT o número de identificación.')
      identification.reportValidity()
      return
    }

    if (email instanceof HTMLInputElement && !email.value.trim()) {
      email.setCustomValidity('Ingrese su correo electrónico.')
      email.reportValidity()
      return
    }

    const numIde = identification instanceof HTMLInputElement ? identification.value.trim() : ''
    const correoElectronico = email instanceof HTMLInputElement ? email.value.trim() : ''

    setIsLoading(true)
    setStatus('')

    try {
      const response = await ValidarCertificadoService.validarCertificado({
        numIde,
        correoElectronico,
      })
      setStatus(response.mensaje || 'Validación exitosa.')
      form.reset()
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : 'Ocurrió un error al validar la identidad.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="flex w-full max-w-[452px] flex-col items-center gap-6 rounded-lg border bg-card p-[23px] text-card-foreground">
      <img
        src={logo}
        alt="Inter Rapidísimo"
        width={322}
        height={120}
        className="h-auto w-full max-w-[322px]"
      />

      <form
        onSubmit={handleSubmit}
        onChange={() => setStatus('')}
        aria-labelledby="login-title"
        className="w-full"
      >
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-xl leading-[22px] font-semibold">
              <h1 id="login-title">Bienvenido al portal de colaboradores</h1>
            </CardTitle>
            <CardDescription>Se validará su identidad.</CardDescription>
          </CardHeader>

          <CardContent className="grid gap-4">
            <Separator />
            <div className="mx-auto grid w-full max-w-72 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="identification" className="leading-5">Identificación</Label>
                <Input
                  id="identification"
                  name="identification"
                  placeholder="Ingrese su NIT o número de identificación"
                  autoComplete="username"
                  className="text-sm"
                  disabled={isLoading}
                  onChange={(event) => event.currentTarget.setCustomValidity('')}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="leading-5">Correo electrónico</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="nombre@email.com"
                  autoComplete="email"
                  className="text-sm"
                  disabled={isLoading}
                  onChange={(event) => event.currentTarget.setCustomValidity('')}
                  required
                />
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex-col justify-center gap-2 text-center">
            <div className="flex flex-wrap justify-center gap-2">
              <Button type="submit" variant="outline" className="min-w-[70px]" disabled={isLoading}>
                {isLoading ? 'Validando...' : 'Validar'}
              </Button>
            </div>
            <p role="status" className="text-muted-foreground empty:hidden">{status}</p>
          </CardFooter>
        </Card>
      </form>
    </section>
  )
}