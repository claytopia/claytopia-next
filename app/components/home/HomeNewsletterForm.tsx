'use client'

import { useActionState, useEffect, useRef } from 'react'
import { submitNewsletter } from '../../newsletter/actions'

const initialState = { success: false, message: '' }

const inputClass =
  'flex-1 basis-48 rounded-full border border-[#8A7D72] bg-surface px-5 py-4 text-base text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary'

// Kompakte Newsletter-Anmeldung für die Startseite – nutzt dieselbe Anmeldung wie /newsletter.
export function HomeNewsletterForm() {
  const [state, formAction, isPending] = useActionState(submitNewsletter, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) formRef.current?.reset()
  }, [state.success])

  return (
    <form ref={formRef} action={formAction} className="mt-2 flex w-full max-w-xl flex-wrap justify-center gap-3">
      <label htmlFor="home-nl-name" className="sr-only">Name</label>
      <input id="home-nl-name" name="name" type="text" required autoComplete="given-name" placeholder="Dein Name" className={inputClass} />
      <label htmlFor="home-nl-email" className="sr-only">E-Mail-Adresse</label>
      <input id="home-nl-email" name="email" type="email" required autoComplete="email" placeholder="deine@email.de" className={inputClass} />
      <button
        type="submit"
        disabled={isPending}
        className="rounded-full bg-foreground px-7 py-4 text-base font-semibold text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? 'Wird gesendet …' : 'Anmelden'}
      </button>
      {state.message && (
        <p role="status" className={`w-full text-sm ${state.success ? 'text-green-800' : 'text-red-800'}`}>
          {state.message}
        </p>
      )}
    </form>
  )
}
