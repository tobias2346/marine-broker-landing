'use client'
import { useActionState, useEffect } from 'react'
import { contactInputs } from '@/utils'
import { toast } from 'sonner';
import { contact } from '@/app/client/formClientActions';

const fieldClass = 'w-full border border-[#8A99A8] px-3 font-normal focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'

/**
 * Sends the form data to Marine Broker's email with EmailJS.
 * Limits sending to 3 emails per day using cookies and shows toast feedback.
 */
const ContactForm = () => {
  const [data, formAction, pending] = useActionState(contact, { status: false, message: '' })

  useEffect(() => {
    if (!data.status) return
    const { status, message } = data
    if (status === 200) toast.success(message)
    else if (status === 401) toast.warning(message)
    else toast.error(message)
  }, [data])

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {contactInputs.map(({ name, title, placeHolder, type, minlength, maxlength }) => (
        <label key={name} className="flex flex-col gap-1.5 font-semibold">
          {title}
          <input
            name={name}
            type={type || 'text'}
            required
            minLength={minlength}
            maxLength={maxlength}
            placeholder={placeHolder}
            className={`${fieldClass} h-12`}
          />
        </label>
      ))}
      <label className="flex flex-col gap-1.5 font-semibold">
        Mensaje
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={500}
          placeholder="Escriba aquí su mensaje..."
          className={`${fieldClass} h-32 py-3`}
        ></textarea>
      </label>
      <button
        type="submit"
        disabled={pending}
        className="h-[52px] bg-primary font-semibold text-white transition-colors hover:bg-primary/90 disabled:opacity-70"
      >
        {pending ? 'Enviando...' : 'Enviar mensaje'}
      </button>
    </form>
  )
}

export default ContactForm
