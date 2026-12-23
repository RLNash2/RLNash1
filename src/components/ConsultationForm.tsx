import { useRef, useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { pages, settings } from '@/lib/content'
import { track } from '@/lib/track'

/**
 * The consultation request: the site's one form and its one conversion.
 * Two steps and seven questions: what they want help with, then how to reach them.
 *
 * It is a Netlify form. The matching hidden copy lives in /public/__forms.html so Netlify detects it
 * at deploy time, and every field name here has to be listed there or Netlify drops it.
 * Submissions are emailed to the address set in Netlify > Forms (Robert@RLNash.com, which is archived).
 *
 * The fields and their order are fixed in code on purpose: they are not editable in Pages CMS.
 * Never add a field that asks for an account number, a Social Security number or a document.
 */
const FORM = 'consultation-request'

const ASSETS = ['Under $250,000', '$250,000 to $500,000', '$500,000 to $1 million', '$1 million to $3 million', 'More than $3 million', 'Prefer not to say']

// The goals match the firm's own service list (the Services page), so a request maps to a service.
const GOALS = ['Retirement income and cash flow projections', 'Investment portfolio management', 'Pension and Social Security analysis', 'Education funding', 'A 401(k) plan for my business']

async function submitNetlify(form: HTMLFormElement) {
  const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString()
  const res = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
  if (!res.ok) throw new Error(`Form error ${res.status}`)
}

export function ConsultationForm() {
  const copy = pages.contact.form
  const [step, setStep] = useState<1 | 2>(1)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const first = useRef<HTMLFieldSetElement>(null)
  const second = useRef<HTMLFieldSetElement>(null)

  // Check only the questions on screen. The browser shows its own message on the first one that needs an answer.
  const stepIsValid = (box: HTMLFieldSetElement | null) => {
    for (const el of Array.from(box?.elements || []) as HTMLInputElement[]) if (!el.checkValidity()) return el.reportValidity()
    return true
  }
  const next = () => {
    if (!stepIsValid(first.current)) return
    setStep(2)
    requestAnimationFrame(() => second.current?.querySelector<HTMLInputElement>('input:not([type=hidden])')?.focus())
  }
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (step === 1) return next()
    if (!stepIsValid(second.current)) return
    const form = e.currentTarget
    setState('sending')
    try {
      await submitNetlify(form)
      // Counted only once Netlify has accepted the form. The office choice is the only answer that is
      // sent to analytics: never the name, contact details, asset range, goals or message.
      const meeting = (form.elements.namedItem('meeting') as RadioNodeList | null)?.value || undefined
      track('consultation_request', { form_name: 'consultation_request', office: meeting })
      setState('sent')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent')
    return (
      <div className="flex items-start gap-4 border border-line bg-mist p-6" role="status">
        <Check className="mt-1 h-6 w-6 shrink-0 text-blue-deep" aria-hidden="true" />
        <div>
          <p className="h-item font-display font-semibold text-navy">{copy.sentTitle}</p>
          {copy.sentText ? <p className="mt-1.5">{copy.sentText}</p> : null}
        </div>
      </div>
    )

  return (
    // noValidate: each step is checked by stepIsValid, so a question on the hidden step never blocks the button.
    <form name={FORM} method="POST" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="form-name" value={FORM} />
      <input type="hidden" name="subject" value="Consultation request from rlnash.com" />
      <p className="hidden">
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <p className="label" aria-live="polite">
        Step {step} of 2: {step === 1 ? 'what you want help with' : 'how to reach you'}
      </p>

      <fieldset ref={first} className={`mt-5 grid gap-7 ${step === 1 ? '' : 'hidden'}`}>
        <legend className="sr-only">What you want help with</legend>

        <div role="group" aria-labelledby="f-goals">
          <p id="f-goals" className="field-label">
            What would you like help with?
          </p>
          <p className="meta">Choose any that apply.</p>
          <div className="mt-1.5 grid sm:grid-cols-2 sm:gap-x-6">
            {GOALS.map((g) => (
              <label key={g} className="choice">
                <input type="checkbox" name="goals[]" value={g} />
                <span>{g}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="f-assets" className="field-label">
            About how much do you have to invest or manage?
          </label>
          <p className="meta mb-1.5">A range is all we need. No need to look anything up.</p>
          <select id="f-assets" name="assets" required defaultValue="" className="field">
            <option value="" disabled>
              Choose a range
            </option>
            {ASSETS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="f-message" className="field-label">
            What question or concern should we address first?
          </label>
          <p className="meta mb-1.5">For example, a question you want answered, or something that has made you hesitate to work with an advisor. Optional.</p>
          <textarea id="f-message" name="message" rows={4} className="field" />
          {copy.sensitiveNote ? <p className="meta mt-2">{copy.sensitiveNote}</p> : null}
        </div>

        <div>
          <button type="button" className="btn btn-primary" onClick={next}>
            Continue
          </button>
        </div>
      </fieldset>

      <fieldset ref={second} className={`mt-5 grid gap-6 ${step === 2 ? '' : 'hidden'}`}>
        <legend className="sr-only">How to reach you</legend>

        <div>
          <label htmlFor="f-name" className="field-label">
            Full name
          </label>
          <input id="f-name" name="name" required autoComplete="name" className="field" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="f-email" className="field-label">
              Email
            </label>
            <input id="f-email" name="email" type="email" required autoComplete="email" className="field" />
          </div>
          <div>
            <label htmlFor="f-phone" className="field-label">
              Phone
            </label>
            <input id="f-phone" name="phone" type="tel" required autoComplete="tel" className="field" />
          </div>
        </div>

        <div role="radiogroup" aria-labelledby="f-contact">
          <p id="f-contact" className="field-label">
            How should we contact you to schedule?
          </p>
          <div className="flex flex-wrap gap-x-8">
            {['Phone call', 'Email'].map((c, i) => (
              <label key={c} className="choice">
                <input type="radio" name="preferred-contact" value={c} defaultChecked={i === 0} />
                <span>{c}</span>
              </label>
            ))}
          </div>
        </div>

        <div role="radiogroup" aria-labelledby="f-meeting">
          <p id="f-meeting" className="field-label">
            Where would you like to meet?
          </p>
          <div className="grid sm:grid-cols-3 sm:gap-x-6">
            {settings.offices.map((o) => (
              <label key={o.key} className="choice">
                <input type="radio" name="meeting" value={o.key} required />
                <span>
                  {o.city}, {o.state} office
                </span>
              </label>
            ))}
            <label className="choice">
              <input type="radio" name="meeting" value="virtual" required />
              <span>Video meeting</span>
            </label>
          </div>
        </div>

        {state === 'error' ? (
          <p className="font-semibold text-red-deep" role="alert">
            Your request wasn't sent. Please try again in a minute, or call us.
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending' : settings.closing.button}
          </button>
          <button type="button" className="text-link" onClick={() => setStep(1)}>
            Back to step 1
          </button>
        </div>
      </fieldset>
    </form>
  )
}
