'use client'
import React, { useActionState, useEffect } from 'react'
import { CustomButton, CommonInput } from '@/components'
import CommonTextArea from '@/components/common/CommonTextArea';
import { contactInputs } from '@/utils'
import { toast } from 'sonner';
import { contact } from '@/app/client/formClientActions';

/**
 * @function Contact - This component is responsible for displaying a contact section with a form and email sending functionality using the EmailJS library.
 * The function sends the data entered by the user to Marine Broker's email.
 * It checks if the user has sent more than 3 emails per day using cookies, preventing spam.
 * The function provides feedback via toast notifications. 
 */
const ContactForm = () => {

  const [data, formAction, pending] = useActionState(contact, { status: false, message: '' })

  useEffect(() => {
    if (data.status) {
      let { status, message } = data;
      switch (status) {
        case 200:
          toast.success(message)
          break;
        case 401:
          toast.warning(message)
          break;
        default: toast.error(message)
          break;
      }
    }
  }, [data])

  return (
    <form action={formAction} className='w-full h-2/3 flex flex-col md:flex-row md:flex-wrap justify-between md:items-center gap-y-3'>
      {
        contactInputs.map(item => <CommonInput key={item.name} {...item} width='md:w-[45%] xl:w-2/5' />)
      }
      <div className='w-full flex flex-col'>
        <CommonTextArea title='Mensaje'
          name='message'
          width='w-full'
          type="text"
          placeHolder='Escriba aqui...'
          minlength='10'
          maxlength='500'
          required
        />
      </div>
      <CustomButton type='submit' title={pending ? 'Enviando...' : 'Enviar mensaje'} colorType='primary' />
    </form>
  )
}

export default ContactForm