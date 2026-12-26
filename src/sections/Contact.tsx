import { type FormEvent, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  GitBranch,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'
import { contactInfo } from '../data/portfolio'

interface FormValues {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const initialValues: FormValues = {
  name: '',
  email: '',
  message: '',
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {}

    if (current.name.trim().length < 2) {
      nextErrors.name = 'Ingresa tu nombre.'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(current.email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.'
    }

    if (current.message.trim().length < 10) {
      nextErrors.message = 'Cuéntame un poco más (mínimo 10 caracteres).'
    }

    return nextErrors
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validate(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setSubmitError(null)
    setIsSubmitting(true)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: 'Nuevo mensaje desde tu Portafolio',
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      })

      const data = (await response.json()) as { success?: boolean; message?: string }

      if (!response.ok || !data.success) {
        setSubmitError(
          data.message || 'No se pudo enviar el mensaje. Inténtalo nuevamente en unos segundos.',
        )
        return
      }

      setSubmitted(true)
      setValues(initialValues)
    } catch {
      setSubmitError('Ocurrió un error de conexión al enviar el mensaje. Inténtalo nuevamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrors({})
    setSubmitError(null)
  }

  return (
    <section
      id="contact"
      className="relative w-full scroll-mt-24 overflow-hidden px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 -z-10 hidden h-[24rem] w-[32rem] rounded-full bg-blue-600/15 blur-3xl md:block"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10"
      >
        <div className="flex flex-col items-start lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/90 px-3.5 py-1 text-xs font-medium text-sky-400 md:bg-zinc-900/75 md:backdrop-blur-md">
            <Mail className="h-3.5 w-3.5" />
            <span>Contacto</span>
          </div>

          <h2 className="mt-4 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text pb-2 text-3xl font-bold leading-[1.15] tracking-tight text-transparent sm:text-4xl lg:text-5xl">
            ¿Construimos algo juntos?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Estoy disponible para conversar sobre proyectos desafiantes, consultoría técnica o
            oportunidades como desarrollador Full-Stack / Backend. Escríbeme mediante el formulario
            y coordinamos.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-zinc-400 sm:text-sm">
            <MapPin className="h-4 w-4 text-sky-400" />
            <span>{contactInfo.location}</span>
          </div>

          <div className="mt-8 grid w-full grid-cols-2 gap-3">
            <a
              href={contactInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/90 px-4 py-3 text-sm font-medium text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/40 hover:text-white md:bg-zinc-950/80 md:backdrop-blur-md"
            >
              <span className="inline-flex items-center gap-2.5">
                <GitBranch className="h-4 w-4 text-sky-400" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400" />
            </a>

            <a
              href={contactInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/90 px-4 py-3 text-sm font-medium text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/40 hover:text-white md:bg-zinc-950/80 md:backdrop-blur-md"
            >
              <span className="inline-flex items-center gap-2.5">
                <Briefcase className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:p-8 md:bg-zinc-950/85 md:backdrop-blur-lg">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[22rem] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/35 bg-blue-500/15 text-sky-400">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-50">
                    Mensaje enviado
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400">
                    Gracias por escribir. Revisaré tu mensaje y te responderé a la brevedad.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 cursor-pointer rounded-full border border-white/15 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-blue-400/45 hover:text-white"
                  >
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"
                      >
                        Nombre
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        disabled={isSubmitting}
                        value={values.name}
                        onChange={(event) => {
                          setValues((current) => ({ ...current, name: event.target.value }))
                          if (errors.name) {
                            setErrors((current) => ({ ...current, name: undefined }))
                          }
                        }}
                        placeholder="Tu nombre"
                        className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-blue-400/65 focus:outline-none disabled:opacity-60"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"
                      >
                        Correo
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        disabled={isSubmitting}
                        value={values.email}
                        onChange={(event) => {
                          setValues((current) => ({ ...current, email: event.target.value }))
                          if (errors.email) {
                            setErrors((current) => ({ ...current, email: undefined }))
                          }
                        }}
                        placeholder="tu@correo.com"
                        className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-blue-400/65 focus:outline-none disabled:opacity-60"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      disabled={isSubmitting}
                      value={values.message}
                      onChange={(event) => {
                        setValues((current) => ({ ...current, message: event.target.value }))
                        if (errors.message) {
                          setErrors((current) => ({ ...current, message: undefined }))
                        }
                      }}
                      placeholder="Cuéntame sobre el proyecto, rol o idea que tienes en mente..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-blue-400/65 focus:outline-none disabled:opacity-60"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300 sm:text-sm"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-end pt-1">
                    <MagneticButton>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,102,255,0.38)] transition-all hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Enviando...</span>
                          </>
                        ) : (
                          <>
                            <span>Enviar mensaje</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
