import Image from "next/image"
import { AboutButton } from "@/app/(home)"

/**
 * This section contains an "About Us" section with company information and image.
 */
const About = () => {
  return (
    <section id="about" className="w-11/12 md:w-5/6 xl:w-4/5 2xl:w-3/4 mx-auto py-16 md:py-24 px-4 md:px-6">
      <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">
        <div className="w-full md:w-1/2 flex flex-col gap-y-4">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase">SOBRE NOSOTROS</h2>
          <Image
            src="/marineBroker/logocompleto.png"
            alt="Marine Broker Logo"
            width={500}
            height={100}
            className="w-11/12 md:w-99 xl:w-101"
            priority
          />
          <h3 className="text-xl md:text-2xl font-bold text-gray-700">Administramos tus seguros</h3>
          <div className="space-y-4">
            <p className="text-sm text-gray-800 leading-relaxed">
              En Marine Broker, somos especialistas en ofrecer soluciones integrales de seguros para el sector
              marítimo y grandes empresas. Con años de experiencia en el mercado, nos enfocamos en proteger los
              activos más valiosos de nuestros clientes, brindando coberturas personalizadas que se adaptan a las
              complejidades y riesgos únicos de cada operación.
            </p>
            <p className="text-sm text-gray-800 leading-relaxed">
              Nuestro compromiso es claro: garantizar la tranquilidad y seguridad de su negocio, con un equipo de
              profesionales altamente capacitados en seguros marítimos, transporte y riesgos operacionales. Trabajamos
              de la mano con las principales aseguradoras del país y del mundo, ofreciendo productos innovadores y
              competitivos que aseguran la continuidad de su actividad frente a cualquier eventualidad.
            </p>
          </div>
          <div className="pt-2">
            <AboutButton />
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            src="/backGrounds/QuienesSomos.jpg"
            alt="Equipo de Marine Broker"
            width={600}
            height={400}
            className="w-full md:w-102 rounded"
          />
        </div>
      </div>
    </section >
  )
}

export default About

