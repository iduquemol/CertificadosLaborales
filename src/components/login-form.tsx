import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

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

export function LoginForm() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const identification = event.currentTarget.elements.namedItem('identification')
    if (identification instanceof HTMLInputElement && !identification.value.trim()) {
      identification.setCustomValidity('Ingrese su NIT o número de identificación.')
      identification.reportValidity()
      return
    }

    setStatus('La validación de identidad aún no está disponible.')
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

      <form onSubmit={handleSubmit} onChange={() => setStatus('')} aria-labelledby="login-title" className="w-full">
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
                  required
                />
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex-col justify-center gap-2 text-center">
            <div className="flex flex-wrap justify-center gap-2">
              <Button type="submit" variant="outline" className="min-w-[70px]">Validar</Button>
              <Button variant="outline" nativeButton={false} render={<Link to="/generar-certificados" />}>
                Next screen
              </Button>
            </div>
            <p role="status" className="text-muted-foreground empty:hidden">{status}</p>
          </CardFooter>
        </Card>
      </form>
    </section>
  )
}
