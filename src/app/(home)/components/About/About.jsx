import Image from 'next/image'
import React from 'react'
import { AboutButton } from '@/app/(home)'

//This section contains an "About Us" section.
const About = () => {

  return (
    <section className=' w-11/12 2xl:w-5/6 h-auto flex flex-col md:flex-row justify-around rounded-lg gap-y-4 md:gap-0 py-12 md:py-28' id='about'>
      <article className='w-full md:w-2/5 h-full flex flex-col gap-y-3'>
        <h2 className='font-semibold text-gray-500 text-base'>SOBRE NOSOTROS</h2>
        <Image
          src={'/marineBroker/logocompleto.png'}
          alt='Quienes somos'
          width={500}
          height={100}
          className='w-11/12 md:w-80 2xl:w-100'
        />
        <div className=' font-bold text-base lg:text-xl 2xl:text-2xl flex justify-start items-end text-gray-500' >Administramos tus seguros</div>
        <p className={`text-xs xl:text-sm text-start text-gray-500 font-medium`} >En Marine Broker, somos especialistas en ofrecer soluciones integrales de seguros para el sector marítimo y grandes empresas. Con años de experiencia en el mercado, nos enfocamos en proteger los activos más valiosos de nuestros clientes, brindando coberturas personalizadas que se adaptan a las complejidades y riesgos únicos de cada operación.
          Nuestro compromiso es claro: garantizar la tranquilidad y seguridad de su negocio, con un equipo de profesionales altamente capacitados en seguros marítimos, transporte y riesgos operacionales. Trabajamos de la mano con las principales aseguradoras del país y del mundo, ofreciendo productos innovadores y competitivos que aseguran la continuidad de su actividad frente a cualquier eventualidad.
        </p>
        <div>
          <AboutButton />
        </div>
      </article>
      <Image
        src={'/backGrounds/QuienesSomos.jpg'}
        alt='Quienes somos'
        width={600}
        height={100}
        className='w-11/12 md:w-99 2xl:w-101 rounded h-min'
      />
    </section>
  )
}

export default About