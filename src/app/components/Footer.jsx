import Image from "next/image"
import { WppCircle } from "@/components"

//Render the app footer.
const Footer = () => {

  return (
    <footer className='w-full h-auto flex flex-col text-white'>
      <section className='w-full h-100 md:h-40 flex flex-row flex-wrap justify-between md:justify-around items-start bg-[#0B0814] p-6' >
        <div className='w-auto h-auto flex justify-center items-center'>
          <WppCircle />
          <h3 className=' text-xs md:text-xs font-semibold ml-2'>HABLA CON NOSOTROS</h3>
        </div>
        <div className=' w-auto h-auto flex flex-col justify-start'>
          <h4 className='text-xs xl:text-sm text-gray-300 font-medium '>CONTACTO</h4>
          <p className='text-xs xl:text-sm font-medium'>administracion@marinebroker.com.ar</p>
        </div>
        <div className='w-auto h-auto flex flex-col md:flex-row'>
          <article className="flex flex-col items-start mr-6">
            <h4 className='text-xs xl:text-sm text-gray-300 font-medium '>OFICINAS</h4>
            <div className='w-auto h-auto flex flex-col justify-start'>
              <h6 className=' text-[0.70rem] font-semibold '>Leandro N. Alem 3463</h6>
              <p className='text-xs xl:text-sm font-medium'>Tel: 223 3000 182</p>
            </div>
          </article>
          <div>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.920867532163!2d-57.53703132323914!3d-38.02562424617748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584ddcb16be77c3%3A0x3a19f7b37d457c49!2sLeandro%20N.%20Alem%203463%2C%20B7600%20Mar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1716244241185!5m2!1ses!2sar" className='w-80 md:w-60 h-36 md:h-28 ' allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </section>
      <section className='w-full h-16 flex flex-col md:flex-row justify-around items-center border-t border-gray-800 bg-[#0B0814] '>
        <div className='w-full md:w-1/2 h-1/2 md:h-auto flex flex-row justify-center items-center '>
          <Image
            src={'/marineBroker/logo.png'}
            width={50}
            height={100}
            alt='Logo marine brokers'
          />
          <h3 className='ml-4 text-[0.60rem] font-medium '>2024 Todos los derechos reservados.</h3>
        </div>
        <div className='w-full md:w-1/2 h-1/2 md:h-auto flex flex-row justify-center items-center  font-medium  text-xs'>
          <h4 className='mx-1 text-gray-300 '>Desarrollado por | </h4>
          <a target="blank" className='mx-1 underline underline-offset-4 decoration-primary ' href="https://www.linkedin.com/in/tobias-belfiore-26baa8271/">Tobias Belfiore</a>
          <p className='mx-1 text-gray-300'>y</p>
          <h4 className='mx-1 underline underline-offset-4 decoration-primary' href="https://www.linkedin.com/in/tobias-belfiore-26baa8271/">Fernando Mancini</h4>
        </div>
      </section>
    </footer>
  )
}

export default Footer