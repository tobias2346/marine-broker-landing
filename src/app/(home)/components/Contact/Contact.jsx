import React from 'react'
import {ContactForm} from '@/app/(home)';

/**
 * @function Contact - This component is responsible for displaying a contact section with a form and email sending functionality using the EmailJS library.
 * The function sends the data entered by the user to Marine Broker's email.
 * It checks if the user has sent more than 3 emails per day using cookies, preventing spam.
 * The function provides feedback via toast notifications. 
 */
const Contact = () => {

  return (
    <section id='contact' className='h-auto w-full flex flex-col md:flex-row justify-around py-10 md:py-20 gap-8 md:p-16 2xl:p-40 relative '>
      <div className='w-full md:w-1/2 2xl::w-1/3 h-min flex flex-col justify-around items-start p-4 md:p-0 md:pr-20 gap-y-8'>
        <h2 className='text-4xl 2xl:text-5xl tracking-wide font-semibold text-black'>Contactanos</h2>
        <h4 className=' text-sm md:text-base font-medium text-start text-gray-800'>Para más información sobre nuestros servicios o para programar una consulta, por favor contáctenos. Estamos aquí para servirle y guiarle hacia la mejor protección del mercado.<br /> Gracias por considerar <span className='text-primary font-bold text-sm md:text-lg'>Marine Broker</span> para sus necesidades de seguros.</h4>
      </div>
      <div className='w-full md:w-1/2 2xl:w-104 h-min flex flex-col justify-around items-start px-8 gap-y-4'>
        <h2 className='font-semibold text-2xl xl:text-3xl text-black'>Envianos un <span className='text-primary'> mail</span></h2>
        <ContactForm />
      </div>
    </section>
  )
}

export default Contact