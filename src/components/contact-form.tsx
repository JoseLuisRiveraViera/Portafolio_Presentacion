"use client"

import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { AlertCircle, Loader2, RotateCcw, Send } from "lucide-react"
import { useSiteLocale } from "@/components/site-preferences"

type Field = "name" | "email" | "message"
type Feedback = "sending" | "sendError" | "networkError" | "invalid"

const fields: Field[] = ["name", "email", "message"]
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ContactForm() {
  const { t } = useSiteLocale()
  const [isLoading, setIsLoading] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [validateOnChange, setValidateOnChange] = useState(false)
  const [sent, setSent] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const returnToForm = useRef(false)
  const successTitleId = useId()

  // Focus follows the swap between the form and the confirmation.
  useEffect(() => {
    if (sent) {
      successRef.current?.focus()
    } else if (returnToForm.current) {
      returnToForm.current = false
      formRef.current?.querySelector<HTMLInputElement>("#name")?.focus()
    }
  }, [sent])

  function validate(form: HTMLFormElement) {
    const data = new FormData(form)
    const value = (field: Field) => String(data.get(field) ?? "").trim()
    const nextErrors: Partial<Record<Field, string>> = {}
    if (!value("name")) nextErrors.name = t.form.errors.name
    if (!value("email")) nextErrors.email = t.form.errors.emailRequired
    else if (!emailPattern.test(value("email"))) nextErrors.email = t.form.errors.emailInvalid
    if (value("message").length < 10) nextErrors.message = t.form.errors.message
    return nextErrors
  }

  function handleChange(event: FormEvent<HTMLFormElement>) {
    if (!validateOnChange) return
    const nextErrors = validate(event.currentTarget)
    setErrors(nextErrors)
    if (!fields.some((field) => nextErrors[field])) setFeedback(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const nextErrors = validate(form)
    setErrors(nextErrors)

    const firstInvalid = fields.find((field) => nextErrors[field])
    if (firstInvalid) {
      setValidateOnChange(true)
      setFeedback("invalid")
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus()
      return
    }

    setIsLoading(true)
    setFeedback("sending")

    const formData = new FormData(form)
    const data = Object.fromEntries(formData.entries())

    try {
      const response = await fetch("https://formspree.io/f/mwvjojqb", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
      })

      if (response.ok) {
        toast.success(t.form.successTitle, {
          description: t.form.successDescription,
        })

        setFeedback(null)
        setValidateOnChange(false)
        form.reset()
        setSent(true)
      } else {
        setFeedback("sendError")
        toast.error(t.form.errorTitle, {
          description: t.form.errorDescription,
        })
      }
    } catch {
      setFeedback("networkError")
      toast.error(t.form.networkTitle, {
        description: t.form.networkDescription,
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="form-success" ref={successRef} tabIndex={-1} role="group" aria-labelledby={successTitleId}>
        <span className="form-success-icon" aria-hidden="true">
          <svg viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="24" />
            <path d="M15.5 27.5 22.5 34.5 37 19" />
          </svg>
        </span>
        <h3 id={successTitleId}>{t.form.successTitle}</h3>
        <p>{t.form.successDescription}</p>
        <button
          type="button"
          className="secondary-link secondary-link--compact"
          onClick={() => {
            returnToForm.current = true
            setSent(false)
          }}
        >
          <RotateCcw size={15} aria-hidden="true" /> {t.form.another}
        </button>
      </div>
    )
  }

  const fieldProps = (field: Field) => ({
    id: field,
    name: field,
    required: true,
    disabled: isLoading,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  })

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="field-error">
        <AlertCircle size={14} aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null

  return (
    <form ref={formRef} onSubmit={handleSubmit} onChange={handleChange} noValidate className="contact-form" aria-label={t.form.label}>
      <div className="form-row">
        <div className="form-field" data-invalid={errors.name ? "" : undefined}>
          <label htmlFor="name">{t.form.name}</label>
          <Input type="text" autoComplete="name" className="contact-input" placeholder={t.form.namePlaceholder} {...fieldProps("name")} />
          {fieldError("name")}
        </div>
        <div className="form-field" data-invalid={errors.email ? "" : undefined}>
          <label htmlFor="email">{t.form.email}</label>
          <Input type="email" autoComplete="email" className="contact-input" placeholder={t.form.emailPlaceholder} {...fieldProps("email")} />
          {fieldError("email")}
        </div>
      </div>
      <div className="form-field" data-invalid={errors.message ? "" : undefined}>
        <label htmlFor="message">{t.form.message}</label>
        <Textarea placeholder={t.form.messagePlaceholder} className="contact-input contact-textarea" {...fieldProps("message")} />
        {fieldError("message")}
      </div>

      <Button type="submit" className="contact-submit" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {t.form.sending}
          </>
        ) : (
          <>
            {t.form.submit}
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>
      <p className="form-status" role="status" aria-live="polite" aria-atomic="true">{feedback ? t.form[feedback] : ""}</p>
    </form>
  )
}
