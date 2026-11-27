import React, { useState } from "react"
import { Send, LoaderCircle, CircleCheck, CircleAlert } from "lucide-react"
import { t } from "../i18n/dictionary"

/**
 * Форма обратной связи.
 * - По умолчанию: Netlify Forms (data-netlify + honeypot), отправка fetch-ом на "/".
 * - Если задан GATSBY_FORM_ENDPOINT (например https://formspree.io/f/xxxx), отправка идёт туда
 *   (FormData + Accept: application/json — формат Formspree/Getform).
 */
const FORM_NAME = "contact"
const endpoint = process.env.GATSBY_FORM_ENDPOINT || ""
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// window.fetch (а не fetch): иначе Gatsby подставляет в SSR-бандл полифилл node-fetch,
// который тянет устаревший модуль punycode (DEP0040 + «ERROR UNKNOWN» в консоли)
const encode = (formData) => new URLSearchParams(Array.from(formData.entries())).toString()

export default function ContactForm({ lang }) {
  const d = t(lang).contact
  const [status, setStatus] = useState("idle") // idle | sending | success | error
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState({})

  const validate = (form) => {
    const next = {}
    if (!form.name.value.trim()) next.name = d.required
    if (!form.email.value.trim()) next.email = d.required
    else if (!EMAIL_RE.test(form.email.value.trim())) next.email = d.invalidEmail
    if (!form.message.value.trim()) next.message = d.required
    return next
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus("error")
      setMessage(nextErrors.email === d.invalidEmail && Object.keys(nextErrors).length === 1 ? d.invalidEmail : d.required)
      const first = form.querySelector('[aria-invalid="true"]')
      if (first) first.focus()
      return
    }

    const formData = new FormData(form)
    // honeypot: бот заполнил скрытое поле — делаем вид, что всё ок
    if (formData.get("bot-field")) {
      setStatus("success")
      setMessage(d.success)
      return
    }

    setStatus("sending")
    setMessage("")
    try {
      const response = endpoint
        ? await window.fetch(endpoint, { method: "POST", body: formData, headers: { Accept: "application/json" } })
        : await window.fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: encode(formData),
          })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      form.reset()
      setStatus("success")
      setMessage(d.success)
    } catch (error) {
      setStatus("error")
      setMessage(d.error)
    }
  }

  const fieldClass = (name) => (errors[name] ? "field field--error" : "field")
  const invalid = (name) => (errors[name] ? "true" : undefined)

  return (
    <section className="form-section px-4" aria-labelledby="contact-form-title">
      <form
        className="form"
        name={FORM_NAME}
        method="POST"
        action={endpoint || `/${lang}/contact`}
        data-netlify={endpoint ? undefined : "true"}
        netlify-honeypot={endpoint ? undefined : "bot-field"}
        onSubmit={onSubmit}
        noValidate
      >
        <h2 className="form__title" id="contact-form-title">
          {d.formTitle}
        </h2>
        <input type="hidden" name="form-name" value={FORM_NAME} />
        <input type="hidden" name="lang" value={lang} />
        <p className="form__honeypot">
          <label>
            {d.honeypot} <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <div className="form__grid">
          <div className={fieldClass("name")}>
            <label className="field__label" htmlFor="cf-name">
              {d.name} *
            </label>
            <input className="field__input" id="cf-name" name="name" autoComplete="name" required aria-invalid={invalid("name")} />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="cf-phone">
              {d.phone}
            </label>
            <input className="field__input" id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" />
          </div>
          <div className={fieldClass("email")}>
            <label className="field__label" htmlFor="cf-email">
              {d.email} *
            </label>
            <input
              className="field__input"
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={invalid("email")}
              aria-describedby={errors.email ? "cf-email-hint" : undefined}
            />
            {errors.email ? (
              <small className="field__hint" id="cf-email-hint">
                {errors.email}
              </small>
            ) : null}
          </div>
        </div>
        <div className={fieldClass("message")}>
          <label className="field__label" htmlFor="cf-message">
            {d.message} *
          </label>
          <textarea className="field__input" id="cf-message" name="message" rows={5} required aria-invalid={invalid("message")} />
        </div>

        <div aria-live="polite">
          {status === "success" ? (
            <p className="form__message form__message--success" role="status">
              <CircleCheck className="size-5" aria-hidden="true" /> {message}
            </p>
          ) : null}
          {status === "error" && message ? (
            <p className="form__message form__message--error" role="alert">
              <CircleAlert className="size-5" aria-hidden="true" /> {message}
            </p>
          ) : null}
        </div>

        <div className="form__actions">
          <button
            type="submit"
            className={status === "sending" ? "btn is-loading" : "btn"}
            disabled={status === "sending"}
            aria-busy={status === "sending"}
          >
            {status === "sending" ? d.sending : d.submit}
            {status === "sending" ? <LoaderCircle className="btn__icon" aria-hidden="true" /> : <Send className="btn__icon" aria-hidden="true" />}
          </button>
        </div>
      </form>
    </section>
  )
}
