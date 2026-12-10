import Image from "next/image"

/**
 * "About us" section: title and team photo on the left, company text on the right.
 */
const About = () => {
  return (
    <section
      id="about"
      className="mx-auto grid w-full max-w-[1200px] scroll-mt-28 grid-cols-1 gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-6 md:py-24"
    >
      <div>
        <h2 className="text-sm font-bold tracking-[3px] text-primary">SOBRE NOSOTROS</h2>
        <h3 className="mt-3 text-[2rem] font-bold md:text-[2.5rem]">Administramos tus seguros</h3>
        <Image
          src="/backGrounds/QuienesSomos.jpg"
          alt="Equipo de Marine Broker"
          width={768}
          height={493}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="mt-8 h-auto w-full rounded-3xl"
        />
      </div>
      <div className="space-y-4 leading-relaxed">
        <p>
          En Marine Broker, somos especialistas en ofrecer soluciones integrales de seguros para el sector
          marítimo y grandes empresas. Con años de experiencia en el mercado, nos enfocamos en proteger los
          activos más valiosos de nuestros clientes, brindando coberturas personalizadas que se adaptan a las
          complejidades y riesgos únicos de cada operación.
        </p>
        <p>
          Nuestro compromiso es claro: garantizar la tranquilidad y seguridad de su negocio, con un equipo de
          profesionales altamente capacitados en seguros marítimos, transporte y riesgos operacionales. Trabajamos
          de la mano con las principales aseguradoras del país y del mundo, ofreciendo productos innovadores y
          competitivos que aseguran la continuidad de su actividad frente a cualquier eventualidad.
        </p>
      </div>
    </section>
  )
}

export default About
