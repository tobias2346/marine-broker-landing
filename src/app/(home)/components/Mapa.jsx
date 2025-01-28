import React from 'react'

//This component is responsible for rendering a map with the location of the Marine Broker office.
const Mapa = () => {

  return (
    <section className='w-5/6 md:w-3/4 flex flex-col gap-y-4'>
      <h2 className='text-2xl md:text-4xl font-semibold'>¿Donde encontrarnos?</h2>
      <h6 className='text-base md:text-lg font-semibold text-primary'>Leandro N. Alem 3463</h6>
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.920867532163!2d-57.53703132323914!3d-38.02562424617748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584ddcb16be77c3%3A0x3a19f7b37d457c49!2sLeandro%20N.%20Alem%203463%2C%20B7600%20Mar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1716244241185!5m2!1ses!2sar" className='w-full h-96 md:h-100' allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
    </section>
  )
}

export default Mapa