import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { contact, investorPortal, offices } from '../../data/site'
import './Contact.css'

type FieldName = 'name' | 'email' | 'phone' | 'subject' | 'message'
type Values = Record<FieldName, string>
type Errors = Partial<Record<FieldName, string>>

const emptyValues: Values = { name: '', email: '', phone: '', subject: '', message: '' }

/** Fields in visual order, so focus can move to the first invalid one. */
const fieldOrder: FieldName[] = ['name', 'email', 'phone', 'subject', 'message']

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Enter your full name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address, like name@company.com.'
  if (!values.subject) errors.subject = 'Choose a subject.'
  if (!values.message.trim()) errors.message = 'Write a short message.'
  return errors
}

/** There is no backend: compose the message in the visitor's own email app. */
function composeMailto(values: Values): string {
  const lines = [
    // Mail clients expect CRLF line breaks in a mailto body
    values.message.trim().replace(/\r?\n/g, '\r\n'),
    '',
    values.name.trim(),
    values.email.trim(),
    ...(values.phone.trim() ? [values.phone.trim()] : []),
  ]
  const subject = encodeURIComponent(`${values.subject}: ${values.name.trim()}`)
  const body = encodeURIComponent(lines.join('\r\n'))
  return `mailto:${contact.form.to}?subject=${subject}&body=${body}`
}

function ExternalIcon() {
  return (
    <svg
      className="contact__ext"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 3H3v10h10v-3" />
      <path d="M9 3h4v4" />
      <path d="M13 3 7.5 8.5" />
    </svg>
  )
}

export default function Contact() {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<Values>(emptyValues)
  const [submitted, setSubmitted] = useState(false)
  const [sent, setSent] = useState(false)

  // Errors show only after the first submit, then clear field by field as they are fixed.
  const errors: Errors = submitted ? validate(values) : {}
  const errorCount = Object.keys(errors).length

  const idOf = (name: FieldName) => `${uid}-${name}`
  const errorIdOf = (name: FieldName) => `${uid}-${name}-error`

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setSent(false)
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    const found = validate(values)
    const firstInvalid = fieldOrder.find((name) => found[name])
    if (firstInvalid) {
      setSent(false)
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    setSent(true)
    window.location.href = composeMailto(values)
  }

  /** Shared attributes for a control: ids, value, and the error wiring. */
  const control = (name: FieldName) => ({
    id: idOf(name),
    name,
    value: values[name],
    onChange,
    'aria-invalid': errors[name] ? (true as const) : undefined,
    'aria-describedby': errors[name] ? errorIdOf(name) : undefined,
  })

  const errorLine = (name: FieldName) =>
    errors[name] ? (
      <p className="contact__error" id={errorIdOf(name)}>
        {errors[name]}
      </p>
    ) : null

  let status = ''
  if (sent) status = contact.form.status
  else if (errorCount === 1) status = 'One field needs your attention.'
  else if (errorCount > 1) status = `${errorCount} fields need your attention.`

  return (
    <section id="contact" className="section contact on-grey">
      <div className="wrap contact__grid">
        <div className="contact__info">
          <div className="section-head contact__head">
            <h2 className="t-display-2">{contact.title}</h2>
            <p className="t-lead">{contact.lead}</p>
          </div>

          <ul className="contact__lines">
            {contact.lines.map((line) => (
              <li key={line.id} id={line.id === 'press' ? 'press' : undefined} className="contact__line">
                <p className="t-small">{line.label}</p>
                <a className="t-h3 contact__email" href={`mailto:${line.email}`}>
                  {line.email}
                </a>
                {line.id === 'investors' && (
                  <a
                    className="link contact__portal"
                    href={investorPortal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {investorPortal.label}
                    <ExternalIcon />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                )}
                {line.id === 'press' && <p className="t-small contact__note">{contact.pressLine}</p>}
              </li>
            ))}
          </ul>

          <ul className="contact__offices">
            {offices.map((office) => (
              <li key={office.city} className="contact__office">
                <h3 className="contact__city">{office.city}</h3>
                <address>
                  <a
                    className="contact__address"
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${office.lines.join(', ')} (opens Google Maps in a new tab)`}
                  >
                    {office.lines.map((text) => (
                      <span key={text}>{text}</span>
                    ))}
                  </a>
                </address>
              </li>
            ))}
          </ul>
        </div>

        <form
          ref={formRef}
          className="panel contact__form"
          onSubmit={onSubmit}
          noValidate
          aria-label="Send us a message"
        >
          <div className="contact__field">
            <label className="contact__label" htmlFor={idOf('name')}>
              Full name
            </label>
            <input className="contact__input" type="text" autoComplete="name" required {...control('name')} />
            {errorLine('name')}
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor={idOf('email')}>
              Email
            </label>
            <input
              className="contact__input"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              {...control('email')}
            />
            {errorLine('email')}
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor={idOf('phone')}>
              Phone <span className="contact__optional">(optional)</span>
            </label>
            <input className="contact__input" type="tel" inputMode="tel" autoComplete="tel" {...control('phone')} />
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor={idOf('subject')}>
              Subject
            </label>
            <select
              className="contact__input contact__select"
              required
              data-empty={values.subject === '' ? '' : undefined}
              {...control('subject')}
            >
              <option value="">Choose one</option>
              {contact.form.subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            {errorLine('subject')}
          </div>

          <div className="contact__field contact__field--wide">
            <label className="contact__label" htmlFor={idOf('message')}>
              Message
            </label>
            <textarea className="contact__input contact__textarea" rows={5} required {...control('message')} />
            {errorLine('message')}
          </div>

          <div className="contact__actions contact__field--wide">
            <button type="submit" className="btn btn--gold contact__submit">
              {contact.form.submitLabel}
            </button>
            <p className="t-small contact__status" role="status" aria-live="polite" data-sent={sent ? '' : undefined}>
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
