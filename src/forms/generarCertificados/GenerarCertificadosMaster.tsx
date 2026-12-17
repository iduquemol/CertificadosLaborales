import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

import logo from '@/assets/inter-rapidisimo.png'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const certificateTypes = [
  { value: 'fuente', label: 'Retención en la Fuente' },
  { value: 'iva', label: 'Retención de IVA' },
  { value: 'ica', label: 'Retención de ICA' },
]

const months = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

const years = Array.from({ length: 5 }, (_, index) => String(new Date().getFullYear() - index))

type PeriodSelectProps = {
  id: string
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
  className?: string
  invalid?: boolean
}

function PeriodSelect({ id, label, options, value, onChange, className, invalid }: PeriodSelectProps) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-2 leading-5">{label}</Label>
      <Select value={value} onValueChange={(nextValue) => {
        if (nextValue !== null) onChange(nextValue)
      }}>
        <SelectTrigger
          id={id}
          aria-invalid={invalid}
          aria-describedby={invalid ? 'certificate-status' : undefined}
          className="w-full text-xs text-muted-foreground"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  )
}

export default function GenerarCertificadosMaster() {
  const [certificateType, setCertificateType] = useState('fuente')
  const [year, setYear] = useState(years[0])
  const [from, setFrom] = useState(months[0])
  const [to, setTo] = useState(months[11])
  const [submitted, setSubmitted] = useState(false)
  const invalidRange = submitted && certificateType !== 'fuente' && months.indexOf(from) > months.indexOf(to)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="grid min-h-svh place-items-center p-4">
      <section className="flex w-full max-w-[694px] flex-col items-center gap-6 rounded-lg border bg-card p-[23px] text-card-foreground">
        <img src={logo} alt="Inter Rapidísimo" width={322} height={120} className="h-auto w-full max-w-[322px]" />

        <form onSubmit={handleSubmit} aria-labelledby="certificates-title" className="w-full">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-xl leading-[22px] font-semibold">
                <h1 id="certificates-title">Bienvenido al portal de colaboradores</h1>
              </CardTitle>
              <CardDescription>Descarga los certificados que necesitas.</CardDescription>
            </CardHeader>

            <CardContent className="grid gap-4">
              <Separator />
              <div className="grid gap-2 [overflow-wrap:anywhere]">
                <p><strong>Colaborador:</strong> IT QUALIS SAS</p>
                <p><strong>Correo electrónico:</strong> colaborador@example.com</p>
              </div>
              <Separator />

              <div className="grid gap-2">
                <p id="certificate-type" className="font-bold">Tipo de certificado</p>
                <Tabs value={certificateType} onValueChange={(value) => {
                  setCertificateType(value)
                  setSubmitted(false)
                }}>
                  <TabsList aria-labelledby="certificate-type" className="grid w-full grid-cols-3 max-sm:group-data-horizontal/tabs:h-auto sm:group-data-horizontal/tabs:h-[30px]">
                    {certificateTypes.map(({ value, label }) => (
                      <TabsTrigger key={value} value={value} className="whitespace-normal sm:whitespace-nowrap">
                        {label}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {certificateTypes.map(({ value }) => (
                    <TabsContent key={value} value={value} className="grid grid-cols-2 gap-4 rounded-lg border p-[15px] sm:grid-cols-[minmax(0,216px)_1fr_100px_100px_1fr]">
                      <PeriodSelect
                        id={`${value}-year`}
                        label="Año del certificado"
                        options={years}
                        value={year}
                        onChange={(nextYear) => { setYear(nextYear); setSubmitted(false) }}
                        className="col-span-2 sm:col-span-1"
                      />
                      {value !== 'fuente' && (
                        <>
                          <PeriodSelect
                            id={`${value}-from`}
                            label="Desde"
                            options={months}
                            value={from}
                            onChange={(nextFrom) => { setFrom(nextFrom); setSubmitted(false) }}
                            className="sm:col-start-3"
                          />
                          <PeriodSelect
                            id={`${value}-to`}
                            label="Hasta"
                            options={months}
                            value={to}
                            onChange={(nextTo) => { setTo(nextTo); setSubmitted(false) }}
                            invalid={invalidRange}
                            className="sm:col-start-4"
                          />
                        </>
                      )}
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            </CardContent>

            <CardFooter className="flex-col items-stretch gap-2">
              <div className="flex flex-wrap justify-between gap-2">
                <Button variant="outline" className="bg-muted" nativeButton={false} render={<Link to="/" />}>
                  Cerrar sesión
                </Button>
                <Button type="submit" variant="outline">Enviar al correo</Button>
              </div>
              <p id="certificate-status" role="status" className="text-muted-foreground empty:hidden">
                {submitted && (invalidRange
                  ? 'El mes final debe ser igual o posterior al mes inicial.'
                  : 'El envío de certificados aún no está disponible.')}
              </p>
            </CardFooter>
          </Card>
        </form>
      </section>
    </main>
  )
}
